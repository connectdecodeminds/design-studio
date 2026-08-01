import json

def update_json(file, is_en):
    with open(file, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    if 'about' not in data:
        data['about'] = {}
        
    data['about']['ourMethod'] = "Our Method" if is_en else "हमारी कार्यप्रणाली"
    data['about']['ourMethodDesc'] = (
        "We pair scientifically validated psychometric assessments with deeply empathetic human counselling to unlock clarity and drive actionable transformation."
        if is_en else
        "स्पष्टता लाने और सकारात्मक परिवर्तन को प्रेरित करने के लिए हम वैज्ञानिक रूप से मान्य साइकोमेट्रिक आकलनों को अत्यधिक सहानुभूतिपूर्ण मानवीय परामर्श के साथ जोड़ते हैं।"
    )
    
    with open(file, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

update_json('src/i18n/locales/en.json', True)
update_json('src/i18n/locales/hi.json', False)
