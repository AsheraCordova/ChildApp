#!/usr/bin/env node
/**
 * zip-folder.js
 *
 * Usage:
 *   node zip-folder.js
 *
 */

const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

/**
 * Zip multiple directories into one archive
 * @param {string[]} sourceDirs - list of directories
 * @param {string} outPath - output zip file path
 */
async function zipFolders(sourceDirs, outPath) {
  return new Promise((resolve, reject) => {
    // Prepare output stream (overwrite if exists)
    const output = fs.createWriteStream(outPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => {
      resolve({
        bytes: archive.pointer(),
        outPath,
      });
    });

    archive.on('warning', (err) => {
      if (err.code === 'ENOENT') {
        console.warn('Archiver warning:', err.message);
      } else {
        reject(err);
      }
    });

    archive.on('error', (err) => {
      reject(err);
    });

    archive.pipe(output);

    // Add each directory
    for (const dir of sourceDirs) {
      if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
        console.warn(`Skipping invalid directory: ${dir}`);
        continue;
      }
      const baseName = path.basename(dir);
      archive.directory(dir, baseName);
    }

    archive.finalize();
  });
}

// CLI handling
async function main() {
  const zipDirs = ['platforms/android/app/src/main/assets/www', 'platforms/android/app/src/main/res',
  'platforms/android/app/src/main/res-ios', 'platforms/android/app/src/main/res-swt', 
  'platforms/android/app/src/main/resources'];
  const dirs = zipDirs.map((d) => path.resolve(d));

  console.log(`Zipping directories:`);
  dirs.forEach((d) => console.log(' -', d));

  try {
    const res = await zipFolders(dirs, "ChildApp.zip");
    console.log(`Done — ${res.bytes} bytes written to ${res.outPath}`);
  } catch (err) {
    console.error('Failed to create zip:', err.stack || err);
    process.exit(1);
  }
}

if (require.main === module) main();