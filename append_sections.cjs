const fs = require('fs');
const indexFile = 'src/index.css';
const sectionsFile = 'src/premium_sections.css';

let indexCss = fs.readFileSync(indexFile, 'utf8');
let sectionsCss = fs.readFileSync(sectionsFile, 'utf8');

// Append the new premium rules to the bottom to override original ones
fs.writeFileSync(indexFile, indexCss + '\n\n' + sectionsCss);
console.log('Appended premium sections CSS to index.css');
