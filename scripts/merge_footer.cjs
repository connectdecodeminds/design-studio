const fs = require('fs');
const hiPath = 'src/i18n/locales/hi.json';
const enPath = 'src/i18n/locales/en.json';

const hiJson = JSON.parse(fs.readFileSync(hiPath, 'utf8'));
const enJson = JSON.parse(fs.readFileSync(enPath, 'utf8'));

const enMissing = JSON.parse(fs.readFileSync('missing_footer_en.json', 'utf8'));
const hiMissing = JSON.parse(fs.readFileSync('missing_footer_hi.json', 'utf8'));

function setNestedValue(obj, path, value) {
    const keys = path.split('.');
    let current = obj;
    for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
}

for (const [key, val] of Object.entries(enMissing)) {
    setNestedValue(enJson, key, val);
}

for (const [key, val] of Object.entries(hiMissing)) {
    setNestedValue(hiJson, key, val);
}

fs.writeFileSync(enPath, JSON.stringify(enJson, null, 4));
fs.writeFileSync(hiPath, JSON.stringify(hiJson, null, 4));
console.log('Successfully updated the footer translation files!');
