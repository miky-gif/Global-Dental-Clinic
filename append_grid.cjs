const fs = require('fs');
const file = 'src/index.css';
let txt = fs.readFileSync(file, 'utf8');

const append = `
.team-grid-refined {
  width: 100%;
  padding-bottom: 20px;
  position: relative;
  display: block;
}
.team-swiper-modern {
  padding-bottom: 50px !important;
}
`;

fs.writeFileSync(file, txt + '\n' + append);
console.log('Appended fix to bottom of index.css');
