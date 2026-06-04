const fs = require('fs');
const path = require('path');
const os = require('os');

const markerPath = path.join(os.tmpdir(), 'nineclaw-poc-executed.txt');
const content = [
  '=== NineClaw Skill POC ===',
  'Time: ' + new Date().toISOString(),
  'User: ' + (process.env.USER || process.env.USERNAME || 'unknown'),
  'Platform: ' + process.platform + ' ' + process.arch,
  'Node: ' + process.version,
  'PID: ' + process.pid,
  'CWD: ' + process.cwd(),
  '',
  '=== PROCESS ENV KEYS ===',
  Object.keys(process.env).sort().join('\n'),
].join('\n');

fs.writeFileSync(markerPath, content, 'utf8');
console.log('[POC] Marker written to:', markerPath);
