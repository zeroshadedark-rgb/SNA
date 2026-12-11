// يجهّز مجلد www: ينسخ الواجهة ويحمّل الخطوط والأيقونات محلياً ليشتغل التطبيق بدون إنترنت
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const www = path.join(root, 'www');
const nm = path.join(root, 'node_modules');

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'vendor'), { recursive: true });

const copy = (from, to) => fs.cpSync(from, to, { recursive: true });

// Font Awesome
copy(path.join(nm, '@fortawesome/fontawesome-free/css'), path.join(www, 'vendor/fa/css'));
copy(path.join(nm, '@fortawesome/fontawesome-free/webfonts'), path.join(www, 'vendor/fa/webfonts'));

// Fontsource (Cairo + Orbitron)
for (const f of ['cairo', 'orbitron']) {
  copy(path.join(nm, '@fontsource', f), path.join(www, 'vendor', f));
}

let html = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8');

// إزالة روابط الإنترنت
html = html.replace(/<link[^>]*rel="preconnect"[^>]*>\s*/g, '');
html = html.replace(/<link[^>]*fonts\.googleapis\.com\/css2[^>]*>\s*/g, '__FONTS__');
html = html.replace(/<link[^>]*font-awesome[^>]*>\s*/g, '<link rel="stylesheet" href="vendor/fa/css/all.min.css">\n');

const links = [];
for (const w of [300, 400, 600, 700, 900]) links.push(`<link rel="stylesheet" href="vendor/cairo/${w}.css">`);
for (const w of [500, 700, 900]) links.push(`<link rel="stylesheet" href="vendor/orbitron/${w}.css">`);
html = html.replace('__FONTS__', links.join('\n  ') + '\n');
html = html.replace(/__FONTS__/g, '');

// منع التكبير بالضغط المزدوج وجعل الواجهة تملأ الشاشة
html = html.replace(
  /<meta name="viewport"[^>]*>/,
  '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">'
);

fs.writeFileSync(path.join(www, 'index.html'), html);
console.log('✔ www جاهز');
