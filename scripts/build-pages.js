// ApexFlow AI - Decoupled Content Builder & Validator
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('⚡ ApexFlow AI - Validating Decoupled Content Architecture...');

const dataFiles = ['site.json', 'features.json', 'pricing.json', 'testimonials.json'];
let validCount = 0;

dataFiles.forEach(file => {
  const filePath = path.join(rootDir, 'src', 'data', file);
  if (fs.existsSync(filePath)) {
    try {
      const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      console.log(`  ✓ ${file} loaded and parsed successfully.`);
      validCount++;
    } catch (e) {
      console.error(`  ✕ Error parsing ${file}: ${e.message}`);
    }
  } else {
    console.error(`  ✕ Missing content file: ${filePath}`);
  }
});

if (validCount === dataFiles.length) {
  console.log('✅ Content architecture validated! Non-technical content teams can freely modify JSON data files.');
} else {
  process.exit(1);
}
