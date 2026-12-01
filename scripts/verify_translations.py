#!/usr/bin/env python3
"""Compare mirror translations with their rendered official Markdown source.

Page and exact code checks can run before rendering. Hand-evaluate prose fidelity,
technical terminology and any approved example changes separately.
"""
from __future__ import annotations
import argparse
import difflib
from dataclasses import dataclass
import json
from pathlib import Path
import re
import sys

FENCE = re.compile(r'^(?P<prefix>[ \t]*(?:>[ \t]*)*)(?P<mark>`{3,}|~{3,})(?P<info>.*)$')
FRONTMATTER = re.compile(r'\A---\s*\n(.*?)\n---[ \t]*\n', re.S)
HEADING = re.compile(r'^\s{0,3}(#{1,6})[ \t]+(.+)$')
HAN = re.compile(r'[\u3400-\u9fff]')
LONG_ENGLISH = re.compile(r'\b(?:[A-Za-z]{2,}[ \t]+){6,}[A-Za-z]{2,}\b')

@dataclass
class Block:
    language: str
    content: tuple[str, ...]
    line: int


def fences(text: str) -> tuple[list[Block], list[tuple[int, str]], list[str]]:
    blocks = []
    prose = []
    problems = []
    marker = ''
    content: list[str] = []
    for number, line in enumerate(text.splitlines(), 1):
        m = FENCE.fullmatch(line)
        if not marker:
            if m and (m['mark'][0] != '`' or '`' not in m['info']):
                marker = m['mark']
                prefix = m['prefix']
                language = m['info'].strip().split(' ', 1)[0]
                first = number
            else:
                prose.append((number, line))
            continue
        if m and m['mark'][0] == marker[0] and len(m['mark']) >= len(marker) and not m['info'].strip():
            blocks.append(Block(language, tuple(content), first))
            content = []
            marker = ''
        elif prefix and line.startswith(prefix):
            # Container indentation is not intrinsic code. Do not change any other bytes.
            content.append(line[len(prefix):])
        elif line.startswith('>') and prefix.count('>'):
            match = re.match(r'^(?:[ \t]*>[ \t]?){'+str(prefix.count('>'))+'}', line)
            content.append(line[match.end():] if match else line)
        else:
            content.append(line)
    if marker:
        problems.append(f'unclosed {marker} fence at line {first}')
    return blocks, prose, problems


def compare(slug: str, src: str, dst: str) -> tuple[list[str], list[str]]:
    issues, notes = [], []
    frontmatter = FRONTMATTER.match(dst)
    if frontmatter and re.search(r'^status:\s*translated\s*$', frontmatter.group(1), re.M):
        dst = dst[frontmatter.end():]
    else:
        issues.append('missing status: translated frontmatter')
    source_blocks, source_prose, source_errors = fences(src)
    target_blocks, target_prose, target_errors = fences(dst)
    issues.extend(f'source {e}' for e in source_errors)
    issues.extend(f'target {e}' for e in target_errors)
    old = [(b.language, b.content) for b in source_blocks]
    new = [(b.language, b.content) for b in target_blocks]
    if old != new:
        for tag, a, b, x, y in difflib.SequenceMatcher(a=old, b=new, autojunk=False).get_opcodes():
            if tag != 'equal':
                locate = lambda collection, i: str(collection[i].line) if i < len(collection) else 'end'
                issues.append(f'{tag} {b-a} source code block(s) at line {locate(source_blocks,a)} with {y-x} target block(s) at line {locate(target_blocks,x)}')
    source_headings = sum(bool(HEADING.fullmatch(l)) for _, l in source_prose)
    target_headings = sum(bool(HEADING.fullmatch(l)) for _, l in target_prose)
    if source_headings != target_headings:
        notes.append(f'heading count differs: {source_headings} source, {target_headings} target')
    for line_number, line in target_prose:
        stripped = re.sub(r'`[^`]*`|https?://[^)\s]+|<[^>]+>', '', line)
        if LONG_ENGLISH.search(stripped) and not HAN.search(stripped):
            notes.append(f'possible remaining English prose at line {line_number}')
            if sum('possible remaining' in x for x in notes) >= 5:
                break
    if not HAN.search(' '.join(l for _,l in target_prose)):
        issues.append('no Chinese prose detected')
    return issues, notes


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sources', type=Path, help='official expanded Markdown, organized by manifest slug')
    parser.add_argument('slugs', nargs='*', help='page slugs; default is the full manifest')
    parser.add_argument('--site', type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    pages = json.loads((args.site/'data/inventory.json').read_text())['pages']
    slugs = args.slugs or [p['slug'] for p in pages]
    failed = 0
    for slug in slugs:
        src = args.sources / (slug+'.md')
        dst = args.site / 'content' / (slug+'.md')
        if not src.is_file() or not dst.is_file():
            print(f'FAIL {slug}: missing '+('source' if not src.is_file() else 'translation'))
            failed += 1
            continue
        errors, notes = compare(slug, src.read_text(encoding='utf-8-sig'), dst.read_text(encoding='utf-8-sig'))
        if errors:
            failed += 1
        print(f'{"FAIL" if errors else "PASS"} {slug}' + (': '+'; '.join(errors) if errors else ''))
        for note in notes:
            print('    review:', note)
    print(f'{len(slugs)-failed}/{len(slugs)} pages passed source, translation and exact fenced code checks.')
    return bool(failed)

if __name__ == '__main__':
    sys.exit(main())
