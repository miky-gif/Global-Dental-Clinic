const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'src', 'index.css');
let css = fs.readFileSync(file, 'utf-8');

// The original grid rule that breaks Swiper
const badGrid = `.team-grid-refined {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-bottom: 50px;
}`;

css = css.replace(badGrid, '/* grid removed for swiper compatibility */');

// Remove the old hover states that might conflict
const badHover = `.team-card-refined:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(37, 99, 235, 0.2);
}`;

css = css.replace(badHover, '/* hover removed */');

fs.writeFileSync(file, css);
console.log('Fixed Team grid conflicts');
