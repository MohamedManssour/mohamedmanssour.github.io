const fs = require('node:fs');
const path = require('node:path');
// GitHub Pages serves these entries directly, so deep links work after a refresh.
const html = fs.readFileSync('dist/index.html');
for (const route of ['about', 'contact', 'projects', 'projects/supportdesk', 'projects/accesslab', 'projects/single-project']) {
  const directory = path.join('dist', route);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, 'index.html'), html);
}
fs.writeFileSync('dist/404.html', html);
fs.writeFileSync('dist/.nojekyll', '');
console.log('Prepared direct page entries for GitHub Pages.');
