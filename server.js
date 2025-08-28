// server.js
const http = require('http');
const port = 3000;


const server = http.createServer((req, res) => {
if (req.method === 'GET' && req.url === '/') {
res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
res.end('<h1>Hello Node!!!!</h1>\n');
} else {
res.writeHead(404, { 'Content-Type': 'text/plain' });
res.end('Not Found');
}
});


server.listen(port, () => {
console.log(`Server running at http://localhost:${port}/`);
});