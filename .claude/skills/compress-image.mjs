import tinify from 'tinify';
import fs from 'fs';

const apiKey = fs
  .readFileSync('tool/.env', 'utf-8')
  .match(/TINYPNG_API_KEY=(.+)/)?.[1]
  ?.trim();
if (!apiKey) {
  console.error('No TinyPNG API key found');
  process.exit(1);
}

tinify.key = apiKey;

const input = process.argv[2];
const output = process.argv[3] || input;

if (!input) {
  console.error('Usage: node .claude/skills/compress-image.js <input> [output]');
  process.exit(1);
}

const origSize = fs.statSync(input).size;
console.log('Original:', (origSize / 1024).toFixed(2), 'KB');

tinify
  .fromFile(input)
  .toFile(output)
  .then(() => {
    const newSize = fs.statSync(output).size;
    console.log('Compressed:', (newSize / 1024).toFixed(2), 'KB');
    console.log('Saved:', ((1 - newSize / origSize) * 100).toFixed(2) + '%');
  })
  .catch((err) => {
    console.error('Compression failed:', err.message);
    process.exit(1);
  });
