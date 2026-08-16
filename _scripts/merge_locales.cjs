const fs = require('fs');

const hiPath = 'src/i18n/locales/hi.json';
const enPath = 'src/i18n/locales/en.json';

const hiJson = JSON.parse(fs.readFileSync(hiPath, 'utf8'));
const enJson = JSON.parse(fs.readFileSync(enPath, 'utf8'));

// Reads flat JSON files with dot notation
const extractedEn = JSON.parse(fs.readFileSync('missing_keys.json', 'utf8'));
const hindi1 = JSON.parse(fs.readFileSync('missing_hindi_1.json', 'utf8'));
const hindi2 = JSON.parse(fs.readFileSync('missing_hindi_2.json', 'utf8'));
const hindi3 = JSON.parse(fs.readFileSync('missing_hindi_3.json', 'utf8'));
const hindi4 = JSON.parse(fs.readFileSync('missing_hindi_4.json', 'utf8'));

const allHindiFlat = { ...hindi1, ...hindi2, ...hindi3, ...hindi4 };

function setNestedValue(obj, path, value) {
    const keys = path.split('.');
    let current = obj;
    for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
}

for (const [key, val] of Object.entries(extractedEn)) {
    setNestedValue(enJson, key, val);
}

for (const [key, val] of Object.entries(allHindiFlat)) {
    setNestedValue(hiJson, key, val);
}

fs.writeFileSync(enPath, JSON.stringify(enJson, null, 4));
fs.writeFileSync(hiPath, JSON.stringify(hiJson, null, 4));
console.log('Successfully updated the translation files!');
