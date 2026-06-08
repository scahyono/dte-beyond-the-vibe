const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'docs', 'marp', 'slide-deck.md');
let content = fs.readFileSync(file, 'utf8');

// Split slides by Marp delimiter
const slides = content.split('\n---\n');

function processSlide(slide) {
    const lines = slide.split('\n');
    let notes = [];
    const out = lines.map(line => {
        // Skip code fences and image lines
        if (/^\s*```/.test(line) || /^!\[/.test(line)) return line;
        // find em dash or semicolon
        const m = line.match(/(.*?)(\s*[—;]\s*)(.+)$/);
        if (m) {
            const left = m[1].trimEnd();
            const right = m[3].trim();
            if (right.length > 0) {
                notes.push(right);
                return left;
            }
        }
        return line;
    });

    if (notes.length > 0) {
        // append a notes HTML comment at end of slide
        out.push('');
        out.push('<!-- notes: ' + notes.join(' | ') + ' -->');
    }

    return out.join('\n');
}

const processed = slides.map(processSlide).join('\n---\n');
fs.writeFileSync(file, processed, 'utf8');
console.log('Processed slide-deck.md — moved explanations to notes where found.');
