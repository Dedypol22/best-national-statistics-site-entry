// Nusantara Stats - Static Server for testing
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const appDir = join(here, 'app');
const port = parseInt(process.argv.find(arg => arg.startsWith('--port='))?.split('=')[1] || '8080');

const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

createServer(async (req, res) => {
  let url = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  // Resolve inside app/ only: reject any path that escapes the directory.
  const filePath = join(appDir, url);
  if (!filePath.startsWith(appDir + '/') && filePath !== appDir) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  
  try {
    const content = await readFile(filePath);
    const ext = filePath.substring(filePath.lastIndexOf('.'));
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'text/plain' });
    res.end(content);
  } catch (e) {
    res.writeHead(404);
    res.end('Not Found');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Server running at http://127.0.0.1:${port}/`);
});
