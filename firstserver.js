// import required modules
const http = require('http');
const fs = require('fs');
const path = require('path');
const { start } = require('repl');

// create the server
const server = http.createServer((req,res) => {
    console.log('Request for:', req.url);

    // server index.html
    if (req.url === '/' || req.url ==='/index.html') {
        const filePath = path.join(__dirname, 'index.html');
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain'});
                res.end('Erro loading HTML file.');
            }else {
                res.writeHead(200, { 'Content-Type': 'text/html'});
                res.end(data);
            }
        });

        // Serve styleText.css
    } else if (req.url === '/abc.css') {
        const filePath = path.join(__dirname, 'abc.css');
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type' : 'text/plain'});
                res.end('Error loading CSS file.');
            } else {
                res.writeHead(200, { 'Content-Type' : 'text/plain'});
                res.end(data);
            }
        });

        //404 for other files
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain'});
        res.end('404 - File Not Found');
    }
});

// Define port and start server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});