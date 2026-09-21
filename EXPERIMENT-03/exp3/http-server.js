const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  // Set the response HTTP header with HTTP status and Content type
  res.writeHead(200, {
    'Content-Type': 'text/plain',
    'Custom-Header': 'FSD-Workshop'
  });

  // Send the response body "Hello World"
  res.end('Hello World\n');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log('Press Ctrl+C to stop the server.');
});
