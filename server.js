const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Helper function fs module se HTML file read karke bhejne ke liye
function serveHtml(res, fileName) {
  const filePath = path.join(__dirname, fileName);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('<h1>500 - Internal Server Error</h1>');
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.send(data);
  });
}

// Routes
app.get('/', (req, res) => {
  serveHtml(res, 'index.html');
});

app.get('/about', (req, res) => {
  serveHtml(res, 'about.html');
});

app.get('/contact', (req, res) => {
  serveHtml(res, 'contact.html');
});

// 404 fallback
app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1>');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});