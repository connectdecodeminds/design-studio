const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function (file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.tsx') || file.endsWith('.jsx')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk('src');
let changedCount = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Find all <Link ...> or <a ...>
    content = content.replace(/<(Link|a)\s+([^>]+)>/g, (match, tag, attrs) => {
        if (attrs.includes('target="_blank"') || attrs.includes("target='_blank'") || attrs.includes("target={")) {
            return match;
        }
        return `<${tag} target="_blank" rel="noopener noreferrer" ${attrs}>`;
    });

    // also handle `<Link>` or `<a>` with no attributes
    content = content.replace(/<(Link|a)>/g, (match, tag) => {
        return `<${tag} target="_blank" rel="noopener noreferrer">`;
    });

    if (content !== original) {
        fs.writeFileSync(file, content);
        changedCount++;
        console.log('Updated: ' + file);
    }
});

console.log(`Total files updated: ${changedCount}`);
