// One-off helper: builds the social preview image and favicons from the existing logo.
// Run: node scripts/make-social-images.mjs (outputs are committed in public/)
import sharp from "sharp";

const logo = "src/assets/logo-nav.webp";
const white = { r: 255, g: 255, b: 255, alpha: 1 };

const mark = await sharp(logo).resize({ width: 640 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: white } })
  .composite([{ input: mark, gravity: "center" }])
  .jpeg({ quality: 86 })
  .toFile("public/og-image.jpg");

for (const [file, size] of [["public/favicon-32.png", 32], ["public/apple-touch-icon.png", 180]]) {
  await sharp(logo)
    .resize({ width: size, height: size, fit: "contain", background: white })
    .png()
    .toFile(file);
}
console.log("Wrote og-image.jpg, favicon-32.png, apple-touch-icon.png");
