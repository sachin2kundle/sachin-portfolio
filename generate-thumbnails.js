
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const inputRoot = path.join(__dirname, "public", "images");
const outputRoot = path.join(__dirname, "public", "thumbnails");

const THUMB_WIDTH = 500;

const supportedExtensions = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
];

async function processFolder(inputFolder, outputFolder) {
  if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder, { recursive: true });
  }

  const items = fs.readdirSync(inputFolder);

  for (const item of items) {
    const inputPath = path.join(inputFolder, item);
    const stat = fs.statSync(inputPath);

    // Process nested folders recursively
    if (stat.isDirectory()) {
      const nestedOutputFolder = path.join(
        outputFolder,
        item
      );

      await processFolder(inputPath, nestedOutputFolder);
      continue;
    }

    if (!stat.isFile()) continue;

    const extension = path.extname(item).toLowerCase();

    if (!supportedExtensions.includes(extension)) continue;

    const fileName = path.basename(item, extension);

    const outputPath = path.join(
      outputFolder,
      `${fileName}.webp`
    );

    // Skip if thumbnail already exists
    if (fs.existsSync(outputPath)) {
      console.log(
        `⏭ Skipped: ${path.relative(inputRoot, inputPath)}`
      );
      continue;
    }

    try {
      await sharp(inputPath)
        .resize({
          width: THUMB_WIDTH,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({
          quality: 80,
          effort: 5,
        })
        .toFile(outputPath);

      console.log(
        `✓ Created: ${path.relative(inputRoot, inputPath)} → ${path.relative(outputRoot, outputPath)}`
      );
    } catch (error) {
      console.error(
        `✗ Failed: ${path.relative(inputRoot, inputPath)}`
      );
      console.error(error.message);
    }
  }
}

async function generateThumbnails() {
  if (!fs.existsSync(inputRoot)) {
    console.error("Input folder not found:", inputRoot);
    return;
  }

  console.log("=================================");
  console.log("   WebP Thumbnail Generation");
  console.log("=================================\n");

  await processFolder(inputRoot, outputRoot);

  console.log("\n=================================");
  console.log("✓ Thumbnail generation completed!");
  console.log("=================================");
}

generateThumbnails();