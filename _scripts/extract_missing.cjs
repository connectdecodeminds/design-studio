const fs = require('fs');
const files = [
    'src/pages/Services.tsx',
    'src/pages/CareerCounselling.tsx',
    'src/pages/MentalWellness.tsx',
    'src/pages/ParentingGuidance.tsx',
    'src/components/Header.tsx'
];
const out = {};
files.forEach(file => {
    try {
        const content = fs.readFileSync(file, 'utf8');
        // Match t("key", "default")
        const regex = /t\(\s*["']([^"']+)["']\s*,\s*["']([^"']+)["']/g;
        let match;
        while (match = regex.exec(content)) {
            out[match[1]] = match[2];
        }
    } catch (e) { }
});
fs.writeFileSync('missing_keys.json', JSON.stringify(out, null, 2));
console.log('Extracted ' + Object.keys(out).length + ' keys.');
