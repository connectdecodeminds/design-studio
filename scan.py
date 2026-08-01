
import os
import re

def scan_file(filepath):
    lines = open(filepath, 'r', encoding='utf-8').read().splitlines()
    for i, line in enumerate(lines):
        # Look for >Text< pattern
        matches = re.findall(r'>([^<>{}]*[a-zA-Z]{3,}[^<>{}]*)<', line)
        for m in matches:
            m = m.strip()
            if m and not m.startswith('t('):
                print(f'{filepath}:{i+1}: {m}')

for root, _, files in os.walk('src/components'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            scan_file(os.path.join(root, file))

