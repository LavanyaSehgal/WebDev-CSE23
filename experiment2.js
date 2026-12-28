const fs = require('fs');

// Create
fs.writeFileSync('student.txt', 'Hello Student');

// Read
console.log(fs.readFileSync('student.txt', 'utf8'));

// Update
fs.appendFileSync('student.txt', '\nWelcome to Node.js');

// Read updated file
console.log(fs.readFileSync('student.txt', 'utf8'));

// Delete
fs.unlinkSync('student.txt');

console.log("File deleted");