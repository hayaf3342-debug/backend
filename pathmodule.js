// import path module
const path = require('path');

console.log('Directory Name:',__dirname);
console.log('File Name:',__filename);

const filePath = path.join(__dirname, 'folder', 'file.txt');
console.log('Joined Path:', filePath);

const ext = path.extname('server.js');
console.log('File Extension:', ext);