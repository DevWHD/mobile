const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, 'assets');

// Create assets directory if it doesn't exist
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Create a simple SVG icon and convert to PNG-like placeholder
const iconSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192">
  <rect width="192" height="192" fill="#D4AF37"/>
  <text x="96" y="96" font-size="48" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">V</text>
</svg>`;

// Write as SVG (browsers can handle this)
fs.writeFileSync(path.join(assetsDir, 'icon.png'), iconSVG);
fs.writeFileSync(path.join(assetsDir, 'splash.png'), iconSVG);
fs.writeFileSync(path.join(assetsDir, 'adaptive-icon.png'), iconSVG);
fs.writeFileSync(path.join(assetsDir, 'favicon.png'), iconSVG);

console.log('✓ Assets created successfully');
