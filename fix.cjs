const fs = require('fs');
const path = require('path');
const cssPath = path.join(__dirname, 'src', 'index.css');
let c = fs.readFileSync(cssPath, 'utf-8');

const r = [
  ['var(--primary-green)', 'var(--primary-blue)'],
  ['var(--primary-green-dark)', 'var(--primary-blue-dark)'],
  ['var(--primary-green-light)', 'var(--primary-blue-light)'],
  ['var(--accent-green)', 'var(--accent-blue)'],
  ['var(--logo-brown)', 'var(--logo-navy)'],
  ['rgba(138, 190, 48,', 'rgba(37, 99, 235,'],
  ['rgba(139, 195, 74,', 'rgba(37, 99, 235,'],
  ['#4A3628', '#1E293B'],
  ['#4E3018', '#0F172A'],
  ['#78e08f', '#60A5FA'],
  ['#558B2F', '#1E3A5F'],
  ['#8ABE30', '#2563EB'],
  ['#689124', '#1D4ED8'],
  ['#5a7a1a', '#1e40af'],
  ['#f1f8e9', '#EFF6FF'],
];

for (const [o, n] of r) {
  const e = o.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(e, 'g');
  const cnt = (c.match(re) || []).length;
  c = c.replace(re, n);
  console.log(o + ' -> ' + n + ': ' + cnt);
}

c = c.replace(/border-radius: 30px;/g, 'border-radius: 16px;');
console.log('border-radius: 30px -> 16px');

c = c.replace(/border-radius: 100px;\s*\r?\n\s*\/\* Full pill shape \*\//, 'border-radius: 16px;\r\n  /* Clean rectangular shape */');
console.log('Header pill -> rectangular');

fs.writeFileSync(cssPath, c, 'utf-8');
console.log('DONE');
