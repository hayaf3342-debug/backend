// import the file system module
const fs =require('fs');

// write to a file
fs.writeFileSync('example.text','Hello from Node.js!');
console.log('file create successfully!');

// read File:
const data = fs.readFileSync('example.text','utf8');
console.log('File content:',data);

// Append text
fs.appendFileSync('example.text','\nThis is new  content!');
console.log('File updated!');

// // Delete file
fs.unlinkSync('example.text');
console.log('File deleted!');
