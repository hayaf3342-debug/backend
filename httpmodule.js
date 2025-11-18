// import the http module
const http = require('http');

// create server
const server = http.createServer((req,res) => {
    res.writeHead(200,{'content-Type':'text/plain'});
    res.end('Hello, Sana! This is a Node.js server.');
});

// start the server
server.listen(3000, () => {
    console.log('Server runing at http://localhost:3000');
});