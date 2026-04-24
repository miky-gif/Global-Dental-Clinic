const fs = require('fs');
const file = 'src/index.css';
const txt = fs.readFileSync(file, 'utf8');
const lines = txt.split('\n');

// Verify we are at the right place
let found = false;
for (let i = 690; i < 710; i++) {
    if (lines[i] && lines[i].includes('.team-grid-refined {')) {
        console.log(`Found grid at line ${i + 1}, removing 21 lines`);
        lines.splice(i, 21, '/* removed old conflicting grids */');
        found = true;
        break;
    }
}

if(found) {
    fs.writeFileSync(file, lines.join('\n'));
    console.log('Successfully fixed index.css');
} else {
    console.log('Could not find .team-grid-refined around line 700');
}
