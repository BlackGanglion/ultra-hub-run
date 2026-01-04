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

Use the compression script located at `.claude/skills/compress-image.mjs`:

```bash
node .claude/skills/compress-image.mjs INPUT_PATH OUTPUT_PATH
```

Replace:

- `INPUT_PATH` with the path to the image to compress
- `OUTPUT_PATH` with the desired output path (can be the same as input to overwrite, or omit for in-place compression)

**Important**: All temporary files (such as downloaded images) should be created in the project directory, not in /tmp.

### Step 4: Report Results

After compression, report to the user:

- Original file size
- Compressed file size
- Compression ratio (percentage reduction)
- Output file location

## Example Workflow

### Compress a local image:

```bash
node .claude/skills/compress-image.mjs public/runner/example/avatar.jpg public/runner/example/avatar.jpg
```

### Download and compress an image from URL (for runner avatars):

```bash
# Create runner directory
mkdir -p public/runner/runner-name

# Download image to project directory
curl -L -o public/runner/runner-name/avatar-temp.jpg "https://example.com/image.jpg"

# Compress
node .claude/skills/compress-image.mjs public/runner/runner-name/avatar-temp.jpg public/runner/runner-name/avatar.jpg

# Clean up temp file
rm public/runner/runner-name/avatar-temp.jpg
```

## Notes

- Supported formats: PNG, JPEG, WebP
- The free tier allows 500 compressions per month
- TinyPNG uses smart lossy compression - the quality loss is typically imperceptible
- For runner avatars, save the compressed image to `public/runner/{runner-id}/avatar.jpg`
