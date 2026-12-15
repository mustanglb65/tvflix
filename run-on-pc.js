// Tiny local web server so TVFlix can be tried in a browser on this PC.
const http = require('http'), fs = require('fs'), path = require('path'), { exec } = require('child_process');
const root = path.join(__dirname, 'source');
const PORT = 8765;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root)) { res.statusCode = 403; return res.end(); }
  fs.readFile(f, (e, d) => {
    if (e) { res.statusCode = 404; return res.end('Not found'); }
    res.setHeader('Content-Type', types[path.extname(f)] || 'application/octet-stream');
    res.end(d);
  });
}).listen(PORT, '127.0.0.1', () => {
  const url = 'http://localhost:' + PORT + '/index.html';
  console.log('TVFlix is running at ' + url);
  console.log('Keys: arrow keys + Enter. Esc = Back. Close this window to stop.');
  exec('start "" "' + url + '"');
});
