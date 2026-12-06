# Development

Keep downloaded media, tools, build inputs, scratch data, VM disks, models and
logs in the workspace outside the Git repositories. The shared workspace stores
`Build/Cache` for verified media, `Build/Temporary` for staging,
`Build/ISO` for completed media, `Build/Artifacts` for verification evidence
and `VirtualMachines` for disposable guests. The project is on the external APFS
volume. Check the mount and path before starting large downloads.

## Toolchain and target

| Tool | Purpose |
| --- | --- |
| Git, GitHub CLI | Track project source. Review authenticated owner and remote visibility before publishing. |
| xorriso | Inspect upstream El Torito and system area data, map changed files and replay upstream boot parameters. |
| squashfs-tools | Build the project Casper layer and inspect filesystem metadata. |
| GnuPG and coreutils | Verify the Ubuntu signed checksum list using the trusted Ubuntu image-signing key and verify the ISO hash. Record the input digest with the package and tool versions. |
| QEMU with x86 OVMF | Exercise AMD64 UEFI boot, boot-menu entries, desktop appearance and input. Native AMD64 execution is faster for comprehensive validation. |
| Native AMD64 Ubuntu runner | Build Debian packages and run the installed-session tests with native guest tools. A pinned Ubuntu runner label supplies the host family, while logged tool versions and source digests supply build evidence. |

The initial preview uses a new Casper SquashFS layer and an explicit live boot
entry. Keep the upstream filesystems and boot binaries intact where practical.
Keep the project preview entry in live mode. Verify the existing Ubuntu
installer and any future project installation entry separately. Use a disposable virtual disk for installation checks. The build
should stage an output by filename and only move it into the final directory
after checks pass.

A full Ubuntu desktop image combines multiple filesystem layers. For the first
preview, Casper's supported layered live boot is a smaller change than rebuilding
the base desktop. `live-build` and `debootstrap` can construct an independent
root filesystem. Reproducing Ubuntu Desktop also requires its installer, snaps,
signed boot files and current seeded package selection. Revisit
Ubuntu image construction tooling for an independent release pipeline. Use native
AMD64 Linux when packaging, running chroots, executing target binaries or
performing install/upgrade work. A cross-host ISO remaster can use native macOS
image tools because its overlay work is filesystem assembly.

[Ubuntu Casper package](https://launchpad.net/ubuntu/+source/casper) · [xorriso manual](https://manpages.debian.org/testing/xorriso/xorrisofs.1.en.html) · [GitHub-hosted runner images](https://github.com/actions/runner-images/blob/main/README.md)

## Build the local preview

From the checkout at `Projects/Ubuntu-No-User`, use the pinned Ubuntu media,
AMD64 runtime and Qwen files. Pick an unused output filename.

```sh
workspace="$(cd ../.. && pwd)"
./build/build-preview.sh \
  "$workspace/Build/Cache/ubuntu-26.04.1-desktop-amd64.iso" \
  "$workspace/Tools/llama-b13026-ubuntu-x64/llama-b13026" \
  "$workspace/Models/Qwen" \
  "$workspace/Build/ISO/ubuntu-no-user-preview-rebuild-amd64.iso"
```

The build verifies its pinned base and model digests, assembles the Casper
layer, rebuilds media checksums, validates BIOS and UEFI boot records and writes
the output SHA-256 alongside the ISO. Keep both files together.

## Validation sequence

1. Verify the input checksum manifest signature and the upstream SHA-256, then
   capture the upstream boot and partition reports.
2. Run source checks and inspect the overlay's permissions, owner IDs, startup
   configuration, used binaries and explicitly included assets. Check that the
   shared files and expected boot entry exist in the final ISO.
3. Compare El Torito BIOS and EFI entries and the system-area report with the
   source image. Verify that the output was closed and compute its SHA-256.
4. Boot the project's entry in a diskless AMD64 QEMU guest. For OVMF, open
   the firmware code read-only and use a disposable copy of its NVRAM template.
   Verify entry selection, graphical login, prompt, desktop, application launch
   and visible status. Save serial output or a screenshot with synthetic data.
5. On a disposable disk, exercise the supported install and recovery paths before
   any installation claim. Test the latest security rollup, model offline mode
   when bundled, lock/unlock and restart. Recover from a stopped AI controller.
6. Use native AMD64 verification for performance and graphics and record any
   hardware or emulator-specific limits in the artifact report.

## Reproducibility

Record the build commit, source ISO and checksum manifest hashes, tool versions,
model revision and hash if included, script inputs and output hash. Avoid
embedding host paths or serial numbers in the image. Compare two builds from
the same input and build script. Record any time-dependent media metadata.
Treat bit-for-bit reproducibility as a release test with its own results.
