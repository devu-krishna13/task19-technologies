const fs = require('fs');
const zlib = require('zlib');

const html = fs.readFileSync('C:/Users/GOPIKRISHNAN/Downloads/WritePost blog post templates - 1 · Letter (Substack-style).html', 'utf8');
const tplMatch = html.match(/<script type="__bundler\/template">([\s\S]*?)<\/script>/);
if (!tplMatch) {
  console.error('Missing template');
  process.exit(1);
}
const tpl = JSON.parse(tplMatch[1]);
fs.writeFileSync('scratch/letter-template.html', tpl, 'utf8');
console.log('Extracted HTML length:', tpl.length);

const manMatch = html.match(/<script type="__bundler\/manifest">([\s\S]*?)<\/script>/);
if (manMatch) {
  const manifest = JSON.parse(manMatch[1]);
  for (const [k, v] of Object.entries(manifest)) {
    if (v.mime === 'text/css' || v.mime === 'text/javascript') {
      const buf = Buffer.from(v.data, 'base64');
      const out = v.compressed ? zlib.gunzipSync(buf).toString('utf8') : buf.toString('utf8');
      if (v.mime === 'text/css') {
        fs.writeFileSync('scratch/letter-style-' + k.slice(0, 6) + '.css', out, 'utf8');
        console.log('Extracted CSS:', k.slice(0, 6), out.length);
      }
    }
  }
}
