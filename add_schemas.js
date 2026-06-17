const fs = require('fs');
const path = require('path');

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === '.next' || file === 'build') continue;
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else {
      const ext = path.extname(fullPath);
      if (['.ts', '.tsx', '.js', '.py'].includes(ext)) {
        let content = fs.readFileSync(fullPath, 'utf8');
        if (!content.includes('CODEFILE SCHEMA')) {
          let commentStart = ext === '.py' ? '/**' : '/**';
          let commentEnd = ext === '.py' ? ' */' : ' */';
          // Using python docstrings or block comments. Python actually uses """ but standard block comments can be parsed by IDEs.
          // Wait, python mcp server already has:
          // /**
          //  * CODEFILE SCHEMA
          // ...
          //  */
          
          const schema = `/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename ${fullPath.replace(/\\/g, '/').split('Writer Canvas/')[1]}
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */\n\n`;
          fs.writeFileSync(fullPath, schema + content);
          console.log(`Added schema to ${fullPath}`);
        }
      }
    }
  }
}

processDirectory(path.join(__dirname, 'pulse-canvas', 'src'));
processDirectory(path.join(__dirname, 'canvas-mcp-server'));
