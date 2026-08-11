import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const directoryPath = path.join(__dirname, 'src');

const replacements = [
  // Backgrounds
  { regex: /bg-black\/20/g, replacement: 'bg-surface' },
  { regex: /bg-black\/30/g, replacement: 'bg-surface' },
  { regex: /bg-black\/40/g, replacement: 'bg-surface-elevated' },
  { regex: /bg-black\/60/g, replacement: 'bg-surface-elevated' },
  { regex: /bg-black\/80/g, replacement: 'bg-background/80' },
  { regex: /bg-white\/5/g, replacement: 'bg-surface' },
  { regex: /bg-white\/10/g, replacement: 'bg-surface-elevated' },
  { regex: /bg-white\/20/g, replacement: 'bg-surface-elevated' },
  { regex: /bg-zinc-900\/50/g, replacement: 'bg-surface/50' },
  { regex: /bg-zinc-900/g, replacement: 'bg-surface' },
  { regex: /bg-zinc-800/g, replacement: 'bg-surface-elevated' },

  // Text
  { regex: /(?<!\w)text-zinc-200(?!\w)/g, replacement: 'text-foreground' },
  { regex: /(?<!\w)text-zinc-300(?!\w)/g, replacement: 'text-foreground-muted' },
  { regex: /(?<!\w)text-zinc-400(?!\w)/g, replacement: 'text-foreground-muted' },
  { regex: /(?<!\w)text-zinc-500(?!\w)/g, replacement: 'text-foreground-subtle' },
  
  // text-white -> text-foreground
  { regex: /(?<!\w)text-white(?!\w)/g, replacement: 'text-foreground' },
  
  // Revert buttons with primary/success backgrounds to use text-white instead of text-foreground
  // This is a naive regex that catches "bg-primary text-foreground"
  { regex: /bg-primary(?:\/\d+)?\s+text-foreground/g, replacement: 'bg-primary text-white' },
  { regex: /bg-success(?:\/\d+)?\s+text-foreground/g, replacement: 'bg-success text-white' },
  { regex: /text-foreground\s+bg-primary/g, replacement: 'text-white bg-primary' },

  // Borders
  { regex: /border-white\/5/g, replacement: 'border-border-subtle' },
  { regex: /border-white\/10/g, replacement: 'border-border-strong' },
  { regex: /border-white\/20/g, replacement: 'border-border-strong' },
  { regex: /border-zinc-800/g, replacement: 'border-border-subtle' },
  { regex: /border-zinc-700/g, replacement: 'border-border-strong' },
  
  // Hovers
  { regex: /hover:bg-white\/5/g, replacement: 'hover:bg-surface-active' },
  { regex: /hover:bg-white\/10/g, replacement: 'hover:bg-surface-elevated' },
  { regex: /hover:text-white/g, replacement: 'hover:text-foreground' },
  { regex: /hover:text-zinc-200/g, replacement: 'hover:text-foreground' },
];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  for (const { regex, replacement } of replacements) {
    content = content.replace(regex, replacement);
  }

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
  }
}

function traverseDirectory(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      traverseDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      processFile(fullPath);
    }
  }
}

traverseDirectory(directoryPath);
console.log("Refactoring complete.");
