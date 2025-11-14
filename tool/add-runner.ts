#!/usr/bin/env tsx

/**
 * Interactive CLI tool to add a new runner to the database
 * Usage: tsx tool/add-runner.ts
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { input, select, confirm, checkbox } from '@inquirer/prompts';
import chalk from 'chalk';
import ora from 'ora';
import fetch from 'node-fetch';
import tinify from 'tinify';
import { SponsorList } from '@/database/sponsor';
import { RunnerList } from '@/database/runner';
import type { Runner } from '@/types/runner';

// Get __dirname equivalent in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to generate ID from name
function generateId(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .trim();
}

// Validate URL format
function validateUrl(url: string, required = false): string | true {
  if (!url || url.trim() === '') {
    return required ? 'URL is required' : true;
  }
  try {
    new URL(url);
    return true;
  } catch {
    return 'Please enter a valid URL';
  }
}

// Validate non-empty string
function validateRequired(value: string): string | true {
  if (!value || value.trim() === '') {
    return 'This field is required';
  }
  return true;
}

// Check if a runner with the same name already exists
function validateUniqueName(name: string): string | true {
  if (!name || name.trim() === '') {
    return 'This field is required';
  }
  const existingRunner = RunnerList.find(
    (runner) => runner.name.toLowerCase() === name.trim().toLowerCase()
  );
  if (existingRunner) {
    return `A runner with the name "${existingRunner.name}" already exists (ID: ${existingRunner.id})`;
  }
  return true;
}

// Check if a runner with the same ID already exists
function isIdDuplicate(id: string): boolean {
  return RunnerList.some((runner) => runner.id === id);
}

// Download image from URL
async function downloadImage(url: string, outputPath: string): Promise<number> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download image: ${response.statusText}`);
  }
  const buffer = await response.buffer();
  fs.writeFileSync(outputPath, buffer);
  return buffer.length;
}

// Compress image using TinyPNG
async function compressImage(
  inputPath: string,
  outputPath: string,
  apiKey: string
): Promise<{
  originalSize: number;
  compressedSize: number;
  compressionRatio: string;
}> {
  tinify.key = apiKey;

  const source = tinify.fromFile(inputPath);
  await source.toFile(outputPath);

  // Get file sizes for compression ratio
  const originalSize = fs.statSync(inputPath).size;
  const compressedSize = fs.statSync(outputPath).size;
  const compressionRatio = ((1 - compressedSize / originalSize) * 100).toFixed(2);

  return {
    originalSize,
    compressedSize,
    compressionRatio,
  };
}

// Format file size
function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

// Load TinyPNG API key from .env file
function loadApiKey(): string | null {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const match = envContent.match(/TINYPNG_API_KEY=(.+)/);
    if (match && match[1] && match[1] !== 'your_api_key_here') {
      return match[1].trim();
    }
  }
  return null;
}

// Save API key to .env file
function saveApiKey(apiKey: string): void {
  const envPath = path.join(__dirname, '.env');
  fs.writeFileSync(envPath, `TINYPNG_API_KEY=${apiKey}\n`, 'utf-8');
}

// Main function
async function main(): Promise<void> {
  console.log(chalk.bold.cyan('\n╔════════════════════════════╗'));
  console.log(chalk.bold.cyan('║   Add New Runner to DB     ║'));
  console.log(chalk.bold.cyan('╚════════════════════════════╝\n'));

  try {
    // Basic Information
    console.log(chalk.bold.yellow('📋 Basic Information\n'));

    const name = await input({
      message: 'Runner name:',
      validate: validateUniqueName,
    });

    let id = generateId(name);

    // Check if generated ID is duplicate
    if (isIdDuplicate(id)) {
      console.log(chalk.red(`   ⚠ Generated ID "${id}" already exists!\n`));

      id = await input({
        message: 'Please enter a unique ID:',
        default: id,
        validate: (value) => {
          if (!value || value.trim() === '') {
            return 'ID is required';
          }
          if (isIdDuplicate(value.trim())) {
            return `ID "${value.trim()}" already exists. Please choose a different ID.`;
          }
          return true;
        },
      });
      console.log(chalk.green(`   ✓ Using ID: ${id}\n`));
    } else {
      console.log(chalk.gray(`   Generated ID: ${id}\n`));
    }

    const gender = await select({
      message: 'Gender:',
      choices: [
        { name: '👨 Men', value: 'Men' as const },
        { name: '👩 Women', value: 'Women' as const },
      ],
    });

    const nationality = await input({
      message: 'Nationality (e.g., China, United States of america):',
      validate: validateRequired,
    });

    // URLs Section
    console.log(chalk.bold.yellow('\n🔗 URLs\n'));

    const itraUrl = await input({
      message: 'ITRA URL:',
      validate: (value) => validateUrl(value, true),
    });

    const utmbUrl = await input({
      message: 'UTMB URL:',
      validate: (value) => validateUrl(value, true),
    });

    // Optional URLs
    console.log(chalk.gray('\n   Optional URLs (press Enter to skip)\n'));

    const stravaUrl = await input({
      message: 'Strava URL:',
      validate: validateUrl,
    });

    const xUrl = await input({
      message: 'X (Twitter) URL:',
      validate: validateUrl,
    });

    const instagramUrl = await input({
      message: 'Instagram URL:',
      validate: validateUrl,
    });

    const facebookUrl = await input({
      message: 'Facebook URL:',
      validate: validateUrl,
    });

    const tiktokUrl = await input({
      message: 'TikTok/Douyin URL:',
      validate: validateUrl,
    });

    const wikipediaUrl = await input({
      message: 'Wikipedia URL:',
      validate: validateUrl,
    });

    const linkedinUrl = await input({
      message: 'LinkedIn URL:',
      validate: validateUrl,
    });

    const substackUrl = await input({
      message: 'Substack URL:',
      validate: validateUrl,
    });

    const websiteUrl = await input({
      message: 'Website URL:',
      validate: validateUrl,
    });

    const xiaohongshuUrl = await input({
      message: 'Xiaohongshu (小红书) URL:',
      validate: validateUrl,
    });

    const weiboUrl = await input({
      message: 'Weibo (微博) URL:',
      validate: validateUrl,
    });

    // Sponsors
    console.log(chalk.bold.yellow('\n🏢 Sponsors\n'));

    const sponsorNames = Object.keys(SponsorList);
    const sponsors = await checkbox({
      message: 'Select sponsors (use space to select, enter to confirm):',
      choices: sponsorNames.map((name) => ({
        name,
        value: name,
      })),
    });

    // Build runner object
    const runner: Runner = {
      id,
      name,
      gender,
      nationality,
      itra_url: itraUrl,
      utmb_url: utmbUrl,
      strava_url: stravaUrl || null,
      x_url: xUrl || null,
      instagram_url: instagramUrl || null,
      facebook_url: facebookUrl || null,
      tiktok_url: tiktokUrl || null,
      wikipedia_url: wikipediaUrl || null,
      linkedin_url: linkedinUrl || null,
      substack_url: substackUrl || null,
      website_url: websiteUrl || null,
      xiaohongshu_url: xiaohongshuUrl || null,
      weibo_url: weiboUrl || null,
      promo_ids: [],
      postcard_ids: [],
      sponsors,
    };

    // Display summary
    console.log(chalk.bold.cyan('\n📝 Runner Summary:\n'));
    console.log(chalk.gray(JSON.stringify(runner, null, 2)));

    const confirmAdd = await confirm({
      message: '\nAdd this runner to the database?',
      default: true,
    });

    if (!confirmAdd) {
      console.log(chalk.yellow('\n⚠ Operation cancelled.\n'));
      process.exit(0);
    }

    // Save to database
    const spinner = ora('Adding runner to database...').start();

    try {
      const dbPath = path.join(__dirname, '../database/runner.ts');
      let dbContent = fs.readFileSync(dbPath, 'utf-8');

      // Find the position to insert the new runner
      const lastRunnerMatch = dbContent.match(/\},\n];/);
      if (!lastRunnerMatch) {
        throw new Error('Could not find insertion point in database file');
      }

      // Format the new runner entry
      const runnerEntry = formatRunnerEntry(runner);

      // Insert the new runner
      dbContent = dbContent.replace(/\},\n];/, '},\n' + runnerEntry + '\n];');

      // Write back to file
      fs.writeFileSync(dbPath, dbContent, 'utf-8');

      spinner.succeed(chalk.green('Runner added to database successfully!'));

      // Create avatar directory
      const avatarDir = path.join(__dirname, '../public/runner', id);
      if (!fs.existsSync(avatarDir)) {
        fs.mkdirSync(avatarDir, { recursive: true });
        console.log(
          chalk.green(`✓ Created avatar directory: ${chalk.bold(`public/runner/${id}/`)}`)
        );
      } else {
        console.log(chalk.yellow(`! Avatar directory already exists: public/runner/${id}/`));
      }

      // Handle avatar image
      console.log(chalk.bold.yellow('\n📸 Avatar Image\n'));

      const addAvatar = await confirm({
        message: 'Download and compress avatar image now?',
        default: true,
      });

      if (addAvatar) {
        // Get TinyPNG API key
        let apiKey = loadApiKey();

        if (!apiKey) {
          console.log(
            chalk.gray(
              '  💡 Get a free API key at: https://tinypng.com/developers (500 compressions/month)\n'
            )
          );
          apiKey = await input({
            message: 'TinyPNG API Key:',
            validate: validateRequired,
          });

          // Save API key for future use
          const saveKey = await confirm({
            message: 'Save API key to tool/.env for future use?',
            default: true,
          });

          if (saveKey) {
            saveApiKey(apiKey);
            console.log(chalk.gray('  ✓ API key saved to tool/.env\n'));
          }
        } else {
          console.log(chalk.gray('  ✓ Using saved API key from tool/.env\n'));
        }

        const avatarUrl = await input({
          message: 'Avatar image CDN URL:',
          validate: (value) => validateUrl(value, true),
        });

        const avatarPath = path.join(avatarDir, 'avatar.jpg');
        const tempPath = path.join(avatarDir, 'avatar-temp.jpg');

        try {
          // Download image
          const downloadSpinner = ora('Downloading avatar image...').start();
          const originalSize = await downloadImage(avatarUrl, tempPath);
          downloadSpinner.succeed(
            chalk.green(`Downloaded: ${chalk.bold(formatFileSize(originalSize))}`)
          );

          // Compress image
          const compressSpinner = ora('Compressing image with TinyPNG...').start();
          const { originalSize: origSize, compressedSize, compressionRatio } =
            await compressImage(tempPath, avatarPath, apiKey);
          compressSpinner.succeed(
            chalk.green(
              `Compressed: ${chalk.bold(formatFileSize(origSize))} → ${chalk.bold(formatFileSize(compressedSize))} (${chalk.bold(compressionRatio + '%')} reduction)`
            )
          );

          // Remove temp file
          fs.unlinkSync(tempPath);

          console.log(
            chalk.green(`\n✓ Avatar saved to: ${chalk.bold(`public/runner/${id}/avatar.jpg`)}`)
          );
        } catch (error) {
          const err = error as Error;
          console.error(chalk.red(`\n❌ Failed to process avatar: ${err.message}`));
          console.log(
            chalk.yellow(
              `  Please manually add the avatar image as: ${chalk.bold(`public/runner/${id}/avatar.jpg`)}`
            )
          );
        }
      } else {
        console.log(
          chalk.yellow(
            `  📸 Please add the runner's avatar image as: ${chalk.bold(`public/runner/${id}/avatar.jpg`)}`
          )
        );
      }

      console.log(chalk.bold.green('\n✨ All done!\n'));
    } catch (error) {
      spinner.fail(chalk.red('Failed to add runner'));
      throw error;
    }
  } catch (error) {
    if ((error as any).name === 'ExitPromptError') {
      console.log(chalk.yellow('\n⚠ Operation cancelled by user.\n'));
      process.exit(0);
    }
    const err = error as Error;
    console.error(chalk.red('\n❌ Error:'), err.message);
    process.exit(1);
  }
}

// Format runner entry for TypeScript file
function formatRunnerEntry(runner: Runner): string {
  const lines = ['  {'];

  // Add each field
  lines.push(`    id: '${runner.id}',`);
  lines.push(`    name: '${runner.name}',`);
  lines.push(`    gender: '${runner.gender}',`);
  lines.push(`    nationality: '${runner.nationality}',`);
  lines.push(`    itra_url: '${runner.itra_url}',`);
  lines.push(`    utmb_url: '${runner.utmb_url}',`);
  lines.push(`    strava_url: ${runner.strava_url ? `'${runner.strava_url}'` : 'null'},`);
  lines.push(`    x_url: ${runner.x_url ? `'${runner.x_url}'` : 'null'},`);
  lines.push(
    `    instagram_url: ${runner.instagram_url ? `'${runner.instagram_url}'` : 'null'},`
  );
  lines.push(`    facebook_url: ${runner.facebook_url ? `'${runner.facebook_url}'` : 'null'},`);
  lines.push(`    tiktok_url: ${runner.tiktok_url ? `'${runner.tiktok_url}'` : 'null'},`);
  lines.push(
    `    wikipedia_url: ${runner.wikipedia_url ? `'${runner.wikipedia_url}'` : 'null'},`
  );
  lines.push(`    linkedin_url: ${runner.linkedin_url ? `'${runner.linkedin_url}'` : 'null'},`);
  lines.push(`    substack_url: ${runner.substack_url ? `'${runner.substack_url}'` : 'null'},`);
  lines.push(`    website_url: ${runner.website_url ? `'${runner.website_url}'` : 'null'},`);
  lines.push(
    `    xiaohongshu_url: ${runner.xiaohongshu_url ? `'${runner.xiaohongshu_url}'` : 'null'},`
  );
  lines.push(`    weibo_url: ${runner.weibo_url ? `'${runner.weibo_url}'` : 'null'},`);
  lines.push(`    promo_ids: [],`);
  lines.push(`    postcard_ids: [],`);

  // Add sponsors array
  if (runner.sponsors.length > 0) {
    const sponsorsList = runner.sponsors.map((s) => `'${s}'`).join(', ');
    lines.push(`    sponsors: [${sponsorsList}],`);
  } else {
    lines.push(`    sponsors: [],`);
  }

  lines.push('  },');

  return lines.join('\n');
}

// Run the main function
main();
