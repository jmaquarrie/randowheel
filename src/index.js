import fs from 'node:fs';
import path from 'node:path';

const projectRoot = path.resolve(new URL('.', import.meta.url).pathname, '..');
const message = `\nRandowheel environment is ready.\nProject root: ${projectRoot}\n`;

console.log(message);

const setupNotes = `# Randowheel setup\n\n- Node.js scripts will run from this entry point (src/index.js).\n- Install dependencies with \`npm install\` and format code using Prettier.\n- Add your application code under the \`src\` directory.`;

const notesPath = path.join(projectRoot, 'SETUP_NOTES.md');
if (!fs.existsSync(notesPath)) {
  fs.writeFileSync(notesPath, setupNotes);
}
