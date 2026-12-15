
const fs = require('fs');

// CREATE
fs.writeFileSync('student.txt', 'Name: Rashi\nCourse: B.Tech CSE');
console.log('File created successfully!');

// READ
let data = fs.readFileSync('student.txt', 'utf8');
console.log('\nFile Contents:');
console.log(data);

// UPDATE
fs.appendFileSync('student.txt', '\nYear: Second Year');
console.log('\nFile updated successfully!');

// READ updated content
data = fs.readFileSync('student.txt', 'utf8');
console.log('\nUpdated File Contents:');
console.log(data);

// DELETE
fs.unlinkSync('student.txt');
console.log('\nFile deleted successfully!');
