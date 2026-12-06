"""Prepare GNOME mode settings and the remastered media checksum index."""

import argparse
import hashlib
import json
from pathlib import Path


EXTENSION = "nouser@ubuntu-no-user"
DOCK = "ubuntu-dock@ubuntu.com"


def configure_mode(original: Path, target: Path) -> None:
    mode = json.loads(original.read_text(encoding="utf-8"))
    extensions = mode.get("enabledExtensions", [])
    if DOCK not in extensions:
        raise ValueError(f"{original} does not enable the expected Ubuntu Dock")
    mode["enabledExtensions"] = [
        EXTENSION if extension == DOCK else extension for extension in extensions
    ]
    target.write_text(json.dumps(mode, indent=2) + "\n", encoding="utf-8")


def update_checksums(original: Path, target: Path, replacements: list[str]) -> None:
    entries = {}
    for replacement in replacements:
        path, image_path = replacement.split("=", 1)
        with Path(path).open("rb") as stream:
            checksum = hashlib.file_digest(stream, "md5").hexdigest()
        entries["./" + image_path.lstrip("/")] = checksum

    with original.open(encoding="utf-8") as source, target.open("w", encoding="utf-8") as output:
        for line in source:
            checksum, separator, image_path = line.rstrip("\n").partition("  ")
            if not separator:
                raise ValueError(f"Unrecognized checksum entry {line!r}")
            image_path = "./" + image_path.removeprefix("./").lstrip("/")
            output.write(f"{entries.pop(image_path, checksum)}  {image_path}\n")
        for image_path, checksum in entries.items():
            output.write(f"{checksum}  {image_path}\n")


parser = argparse.ArgumentParser(description=__doc__)
commands = parser.add_subparsers(dest="command", required=True)
for command in ("desktop-mode", "checksum-index"):
    subparser = commands.add_parser(command)
    subparser.add_argument("original", type=Path)
    subparser.add_argument("target", type=Path)
commands.choices["checksum-index"].add_argument("replacements", nargs="+")
args = parser.parse_args()
if args.command == "desktop-mode":
    configure_mode(args.original, args.target)
else:
    update_checksums(args.original, args.target, args.replacements)
