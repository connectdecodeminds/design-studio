
import json
import glob

def deep_update(d, u):
    for k, v in u.items():
        if isinstance(v, dict):
            d[k] = deep_update(d.get(k, {}), v)
        else:
            d[k] = v
    return d

def expand(d):
    res = {}
    for k, v in d.items():
        parts = k.split('.')
        curr = res
        for p in parts[:-1]:
            if p not in curr: curr[p] = {}
            curr = curr[p]
        curr[parts[-1]] = v
    return res

en_data = json.load(open('src/i18n/locales/en.json', encoding='utf-8'))
hi_data = json.load(open('src/i18n/locales/hi.json', encoding='utf-8'))

en_files = ['missing_footer_en.json', 'missing_keys.json']
hi_files = ['missing_footer_hi.json', 'missing_hindi_1.json', 'missing_hindi_2.json', 'missing_hindi_3.json', 'missing_hindi_4.json']

def merge_files(files, target_data):
    for f in files:
        with open(f, encoding='utf-8') as fh:
            d = json.load(fh)
            expanded = expand(d)
            deep_update(target_data, expanded)

merge_files(en_files, en_data)
merge_files(hi_files, hi_data)

with open('src/i18n/locales/en.json', 'w', encoding='utf-8') as f:
    json.dump(en_data, f, indent=2, ensure_ascii=False)
with open('src/i18n/locales/hi.json', 'w', encoding='utf-8') as f:
    json.dump(hi_data, f, indent=2, ensure_ascii=False)
print('Merged all translations!')

