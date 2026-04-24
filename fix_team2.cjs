const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'src', 'index.css');
let css = fs.readFileSync(file, 'utf-8');

const lines = css.split('\n');
for (let i = 0; i < lines.length; i++) {
   if (lines[i].includes('.team-grid-refined {')) {
        console.log(`Found grid at line ${i}`);
        if(i < 3000) {
            // Delete the old duplicate grid entirely (5 lines)
            for(let j=0; j<6; j++){
               lines[i+j] = '/* removed old grid */';
            }
        }
   }
}

fs.writeFileSync(file, lines.join('\n'));
console.log('Done');
