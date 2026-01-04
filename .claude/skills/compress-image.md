# Compress Image Skill

This skill compresses images using the TinyPNG API to reduce file size while maintaining quality.

## Prerequisites

- TinyPNG API key (get a free key at https://tinypng.com/developers - 500 compressions/month)
- The API key should be stored in `tool/.env` as `TINYPNG_API_KEY=your_api_key`

## Usage

When the user asks to compress an image, follow these steps:

### Step 1: Check for TinyPNG API Key

First, check if the API key exists in `tool/.env`:

```bash
cat tool/.env 2>/dev/null | grep TINYPNG_API_KEY
```

If no API key is found, ask the user to provide one:
- Direct them to https://tinypng.com/developers to get a free API key
- Save the key to `tool/.env` as `TINYPNG_API_KEY=their_key`

### Step 2: Prepare the Image

If the user provides:
- **A URL**: Download the image first using curl or wget
- **A local file path**: Use the file directly

### Step 3: Compress the Image

Use the TinyPNG API to compress the image. Run this Node.js script:

```bash
npx tsx -e "
const tinify = require('tinify');
const fs = require('fs');

const apiKey = process.env.TINYPNG_API_KEY || fs.readFileSync('tool/.env', 'utf-8').match(/TINYPNG_API_KEY=(.+)/)?.[1]?.trim();
if (!apiKey) {
  console.error('No TinyPNG API key found');
  process.exit(1);
}

tinify.key = apiKey;

const inputPath = process.argv[2];
const outputPath = process.argv[3] || inputPath;

const originalSize = fs.statSync(inputPath).size;
console.log('Original size:', (originalSize / 1024).toFixed(2), 'KB');

tinify.fromFile(inputPath).toFile(outputPath).then(() => {
  const compressedSize = fs.statSync(outputPath).size;
  const reduction = ((1 - compressedSize / originalSize) * 100).toFixed(2);
  console.log('Compressed size:', (compressedSize / 1024).toFixed(2), 'KB');
  console.log('Reduction:', reduction + '%');
}).catch(err => {
  console.error('Compression failed:', err.message);
  process.exit(1);
});
" INPUT_PATH OUTPUT_PATH
```

Replace:
- `INPUT_PATH` with the path to the image to compress
- `OUTPUT_PATH` with the desired output path (can be the same as input to overwrite)

### Step 4: Report Results

After compression, report to the user:
- Original file size
- Compressed file size
- Compression ratio (percentage reduction)
- Output file location

## Example Workflow

### Compress a local image:
```bash
# Read API key
API_KEY=$(grep TINYPNG_API_KEY tool/.env | cut -d= -f2)

# Compress image
npx tsx -e "
const tinify = require('tinify');
const fs = require('fs');
tinify.key = '$API_KEY';
const input = 'public/runner/example/avatar.jpg';
const output = 'public/runner/example/avatar.jpg';
const origSize = fs.statSync(input).size;
tinify.fromFile(input).toFile(output).then(() => {
  const newSize = fs.statSync(output).size;
  console.log('Compressed:', (origSize/1024).toFixed(2), 'KB ->', (newSize/1024).toFixed(2), 'KB');
  console.log('Saved:', ((1-newSize/origSize)*100).toFixed(2) + '%');
});
"
```

### Download and compress an image from URL:
```bash
# Download image
curl -o temp-image.jpg "https://example.com/image.jpg"

# Get original size
ls -la temp-image.jpg

# Compress
API_KEY=$(grep TINYPNG_API_KEY tool/.env | cut -d= -f2)
npx tsx -e "
const tinify = require('tinify');
const fs = require('fs');
tinify.key = '$API_KEY';
tinify.fromFile('temp-image.jpg').toFile('compressed-image.jpg').then(() => {
  const orig = fs.statSync('temp-image.jpg').size;
  const comp = fs.statSync('compressed-image.jpg').size;
  console.log('Original:', (orig/1024).toFixed(2), 'KB');
  console.log('Compressed:', (comp/1024).toFixed(2), 'KB');
  console.log('Reduction:', ((1-comp/orig)*100).toFixed(2) + '%');
});
"

# Clean up temp file
rm temp-image.jpg
```

## Notes

- Supported formats: PNG, JPEG, WebP
- The free tier allows 500 compressions per month
- TinyPNG uses smart lossy compression - the quality loss is typically imperceptible
- For runner avatars, save the compressed image to `public/runner/{runner-id}/avatar.jpg`
