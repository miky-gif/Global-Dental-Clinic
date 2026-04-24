const fs = require('fs');
const indexFile = 'src/index.css';
const premiumFile = 'src/premium_hero.css';

let indexCss = fs.readFileSync(indexFile, 'utf8');
let premiumCss = fs.readFileSync(premiumFile, 'utf8');

// Append the new premium rules to the bottom to override original ones
fs.writeFileSync(indexFile, indexCss + '\n\n' + premiumCss);
console.log('Appended premium CSS to index.css');
