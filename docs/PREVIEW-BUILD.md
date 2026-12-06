# Building the AMD64 live preview

The preview uses a new Casper SquashFS layer above Canonical's desktop live
layers. This contains the GNOME Shell prompt, Ubuntu session mode override,
llama.cpp CPU runtime and Qwen weights. The original signed kernel, EFI
partition, base desktop layers and upstream installer remain available.

## Pinned inputs

| Input | Upstream | SHA-256 |
| --- | --- | --- |
| Ubuntu Desktop 26.04.1 AMD64 | [Canonical release](https://releases.ubuntu.com/26.04/) | 601e30fbf5d97759367c632e2c33630665039b7e2158fd068403da3ccf1bda1f |
| Qwen3-0.6B Q8_0 | [Qwen model repository](https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/tree/23749fefcc72300e3a2ad315e1317431b06b590a) | 9465e63a22add5354d9bb4b99e90117043c7124007664907259bd16d043bb031 |
| llama.cpp b13026 Linux AMD64 CPU archive | [Upstream build](https://github.com/ggml-org/llama.cpp/releases/tag/b13026) | 8e86a5705d932641dd0707314a157ac41b916c7b5455aae7f5cc56e67ac0cedb |

Verify Canonical's signed release sums against the
[documented image key fingerprint](https://documentation.ubuntu.com/security/software-integrity/image-verification/)
before trusting a new Ubuntu pin. Verify the llama.cpp archive before extracting
it. Keep the upstream model card and Apache-2.0 licence adjacent to the GGUF
as MODEL-CARD.md and LICENSE. The runtime archive includes its MIT licence.

Use Bash, Python 3.11 or newer, xorriso and SquashFS tools with zstd support.
Run the command below from the repository. The build script finds SSD-local
tools under the enclosing workspace. Set UNU_WORKSPACE explicitly on a host
with a different directory layout. Allow at least 24 GB of available build space.

~~~sh
workspace="$(cd ../.. && pwd)"
./build/build-preview.sh \
  "$workspace/Build/Cache/ubuntu-26.04.1-desktop-amd64.iso" \
  "$workspace/Tools/llama-b13026-ubuntu-x64/llama-b13026" \
  "$workspace/Models/Qwen" \
  "$workspace/Build/ISO/ubuntu-no-user-preview-0.3-amd64.iso"
~~~

The script verifies the base and model hashes, checks the appended layer and
GRUB menu in the output, verifies El Torito BIOS and UEFI boot entries, and
writes a SHA-256 sidecar. A fresh output name avoids overwriting a prior build.
The staged overlay has fixed file times. The embedding tool may give each ISO a
different creation timestamp and volume identifiers.

## Testing

~~~sh
node --test tests/actions.test.mjs
~~~

Set UNU_LLAMA_COMPLETION and UNU_MODEL_FILE to also run the real local model
against the prompt fixtures. Use an AMD64 VM with UEFI, 6 GB RAM, no writable disk
and no network. Boot the preview, choose Try Ubuntu if prompted, and try opening
Files through the prompt. Confirm the application renders, the prompt records
the action, and a request to delete files is unsupported. Test BIOS and UEFI
separately. Physical hardware and Secure Boot need their own tests. The custom
overlay currently runs from live media.
