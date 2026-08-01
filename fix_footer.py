
import json
def fix_json(file, is_en):
    with open(file, 'r', encoding='utf-8') as f: data = json.load(f)
    if 'footer' not in data: data['footer'] = {}
    data['footer']['addressLine1'] = 'M-15, Business Square,' if is_en else '??-15, ?????? ????????,'
    data['footer']['addressLine2'] = 'Canada Corner, Nashik,' if is_en else '????? ??????, ?????,'
    data['footer']['addressLine3'] = 'Maharashtra, India' if is_en else '??????????, ????'
    with open(file, 'w', encoding='utf-8') as f: json.dump(data, f, indent=2, ensure_ascii=False)
fix_json('src/i18n/locales/en.json', True)
fix_json('src/i18n/locales/hi.json', False)

