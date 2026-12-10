#!/usr/bin/env python3
'''Normalize Markdown tables in the given files.

Each table header row is rewritten as "| a | b |".
Each separator row is rewritten as "| :--- | :--- |".
Files are changed in place.

Cheat Sheet App
Ronen Rozner, 2026
ronen.rozner@gmail.com
'''

import argparse
import glob
import os
import re
import sys

SEP_RE = re.compile(r"^\|(?:\s*:?-{3,}:?\s*\|)+$")


def cells(line):
    '''Return a list of the cells in a table row.'''
    return [c.strip() for c in line.strip().strip("|").split("|")]


def normalize(path):
    '''Normalize the tables in one file. Return the number of tables changed.'''
    with open(path, encoding="utf-8") as f:
        lines = f.read().split("\n")

    changed = 0
    i = 0

    while i < len(lines) - 1:
        if lines[i].startswith("|") and SEP_RE.match(lines[i + 1]):
            ncols = len(cells(lines[i]))
            lines[i] = "| " + " | ".join(cells(lines[i])) + " |"
            lines[i + 1] = "| " + " | ".join([":---"] * ncols) + " |"
            changed += 1
            i += 2
        else:
            i += 1

    if changed:
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write("\n".join(lines))

    return changed


def expand(targets):
    '''Turn path arguments into a sorted list of file paths.'''
    files = []

    for target in targets:
        matches = glob.glob(target, recursive=True)

        if not matches:
            print("no match:", target, file=sys.stderr)
            continue

        for match in sorted(matches):
            if os.path.isdir(match):
                for name in sorted(os.listdir(match)):
                    path = os.path.join(match, name)
                    if os.path.isfile(path):
                        files.append(path)
            else:
                files.append(match)

    return files


def main():
    '''main entry point for command line usage'''
    parser = argparse.ArgumentParser(
        description="Normalize Markdown tables in place.",
        epilog="examples: script.py dir/file.md  script.py 'dir/*.md'  script.py .",
    )
    parser.add_argument(
        "paths",
        nargs="*",
        help="file, glob pattern, or directory (for example: dir/file.md, 'dir/*.md', .)",
    )
    args = parser.parse_args()

    if not args.paths:
        parser.print_help()
        return 0

    files = expand(args.paths)

    if not files:
        print("no files to process", file=sys.stderr)
        return 1

    total = 0

    for path in files:
        changed = normalize(path)
        total += changed
        print(path + ": tables normalized:", changed)

    print("total tables normalized:", total)
    return 0


if __name__ == "__main__":
    sys.exit(main())
