#!/usr/bin/env bash
# Build the live preview from verified upstream Ubuntu, llama.cpp and Qwen files.
set -euo pipefail

if [[ $# != 4 ]]; then
    echo "Usage: $0 UBUNTU_26.04.1_ISO LLAMA_LINUX_X64_DIRECTORY QWEN_DIRECTORY OUTPUT_ISO" >&2
    exit 2
fi
project="$(cd "$(dirname "$0")/.." && pwd)"
base_iso="$1"
runtime="$2"
model_dir="$3"
output="$4"
workspace="$(printenv UNU_WORKSPACE || true)"
if [[ -z "$workspace" ]]; then
    workspace="$(cd "$project/../.." && pwd)"
fi
export PATH="$workspace/Tools/bin:$PATH"

for utility in xorriso mksquashfs unsquashfs python3; do
    command -v "$utility" >/dev/null
done
mkdir -p "$workspace/Build/Temporary" "$(dirname "$output")"
if [[ -e "$output" || -e "$output.sha256" ]]; then
    printf 'An output file already exists at %s\n' "$output" >&2
    exit 1
fi
scratch="$(mktemp -d "$workspace/Build/Temporary/preview.XXXXXXXX")"
trap 'rm -rf -- "$scratch"' EXIT
uuid=nouser@ubuntu-no-user
layer=minimal.standard.live.nouser.squashfs
mode=usr/share/gnome-shell/modes/ubuntu.json
image_root="$scratch/root"
install_dir="$image_root/opt/ubuntu-no-user"
model_name=Qwen3-0.6B-Q8_0.gguf
mkdir -p "$install_dir/runtime" "$image_root/$(dirname "$mode")" \
    "$image_root/usr/share/gnome-shell/extensions/$uuid"

python3 - "$base_iso" "$model_dir/$model_name" <<'PY'
import hashlib
import sys
pins = (
    "601e30fbf5d97759367c632e2c33630665039b7e2158fd068403da3ccf1bda1f",
    "9465e63a22add5354d9bb4b99e90117043c7124007664907259bd16d043bb031",
)
for path, expected in zip(sys.argv[1:], pins, strict=True):
    with open(path, "rb") as source:
        actual = hashlib.file_digest(source, "sha256").hexdigest()
    if actual != expected:
        raise SystemExit(f"SHA-256 mismatch for {path}")
    print(f"Verified {path}")
PY

xorriso -abort_on FAILURE -indev "$base_iso" -osirrox on \
    -extract /boot/grub/grub.cfg "$scratch/upstream-grub.cfg" \
    -extract /md5sum.txt "$scratch/upstream-md5sum.txt" \
    -extract /casper/minimal.squashfs "$scratch/minimal.squashfs" \
    -extract /casper/minimal.standard.squashfs "$scratch/minimal.standard.squashfs" \
    -extract /casper/minimal.standard.live.squashfs "$scratch/minimal.standard.live.squashfs"

for parent in minimal.standard.live minimal.standard minimal; do
    if unsquashfs -cat "$scratch/$parent.squashfs" "$mode" > "$scratch/ubuntu.json" 2>/dev/null; then
        break
    fi
done
python3 "$project/build/prepare_image.py" desktop-mode "$scratch/ubuntu.json" "$image_root/$mode"
cp "$project/desktop/$uuid/"* "$image_root/usr/share/gnome-shell/extensions/$uuid/"
install -m 755 "$project/desktop/run-qwen" "$install_dir/run-qwen"
install -m 644 "$model_dir/$model_name" "$model_dir/LICENSE" "$model_dir/MODEL-CARD.md" "$install_dir/"
install -m 755 "$runtime/llama-completion" "$install_dir/runtime/"
install -m 644 "$runtime/LICENSE" "$install_dir/runtime/"
cp -P "$runtime"/libggml*.so* "$runtime"/libllama.so* "$runtime"/libllama-common.so* \
    "$runtime/libllama-completion-impl.so" "$install_dir/runtime/"
rm -f -- "$install_dir/runtime/libggml-rpc.so"

mksquashfs "$image_root" "$scratch/$layer" -noappend -all-root -no-xattrs \
    -comp zstd -processors 6 -mkfs-time 1796587200 -all-time 1796587200 -no-progress
cat "$project/build/preview-grub.cfg" "$scratch/upstream-grub.cfg" > "$scratch/grub.cfg"
sed -e 's/Try or Install Ubuntu/Try or Install Ubuntu (unmodified base)/' \
    -e '/^grub_platform$/d' -e 's/^set timeout=30$/set timeout=10/' "$scratch/grub.cfg" > "$scratch/final-grub.cfg"
python3 "$project/build/prepare_image.py" checksum-index \
    "$scratch/upstream-md5sum.txt" "$scratch/md5sum.txt" \
    "$scratch/final-grub.cfg=/boot/grub/grub.cfg" "$scratch/$layer=/casper/$layer"

xorriso -abort_on FAILURE -indev "$base_iso" -outdev "$scratch/artifact.iso" \
    -boot_image any replay -volid "Ubuntu No User Preview" \
    -map "$scratch/final-grub.cfg" /boot/grub/grub.cfg \
    -map "$scratch/md5sum.txt" /md5sum.txt -map "$scratch/$layer" "/casper/$layer" \
    -commit -end

xorriso -abort_on FAILURE -indev "$scratch/artifact.iso" -report_el_torito plain \
    -osirrox on -extract /boot/grub/grub.cfg "$scratch/check-grub.cfg" \
    -extract "/casper/$layer" "$scratch/check-layer.squashfs" \
    > "$scratch/check-boot.txt" 2>&1
cat "$scratch/check-boot.txt"
grep -Eq 'boot img[[:space:]]*:.*BIOS.*y' "$scratch/check-boot.txt"
grep -Eq 'boot img[[:space:]]*:.*UEFI.*y' "$scratch/check-boot.txt"
cmp "$scratch/final-grub.cfg" "$scratch/check-grub.cfg"
cmp "$scratch/$layer" "$scratch/check-layer.squashfs"
unsquashfs -cat "$scratch/check-layer.squashfs" "usr/share/gnome-shell/extensions/$uuid/metadata.json"
python3 - "$scratch/artifact.iso" "$output" <<'PY'
import hashlib
import os
from pathlib import Path
import sys

source, output = map(Path, sys.argv[1:])
checksum = Path(str(output) + ".sha256")
with source.open("rb") as stream:
    digest = hashlib.file_digest(stream, "sha256").hexdigest()
with checksum.open("x", encoding="ascii") as index:
    index.write(f"{digest}  {output.name}\n")
try:
    os.link(source, output)
except OSError:
    checksum.unlink()
    raise
print(f"{digest}  {output}")
PY
