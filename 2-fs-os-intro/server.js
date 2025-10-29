// How NodeJS differs from Vanilla JS
// 1. Node runs on a server - not in a browser (backend not frontend)
// 2. The console is the terminal window
console.log('hello world');
// 3. global object instead of window object
// console.log(global);
// 4. Has common core modules that we will explore
// 5. CommonJS (uses require()) modules instead of ES6 modules (uses import from)

const os = require('os');
const path = require('path');
const { add, subtruct, multiply, divide } = require('./math');

// console.log(os.type());
// console.log(os.version());
console.log(os.homedir());

// console.log(__dirname);
// console.log(__filename);

// console.log(path.dirname(__filename)); 
// directory name
// console.log(path.basename(__filename)); 
// base name = full name
// console.log(path.extname(__filename)); 
// extantion name

console.log(__dirname);
console.log(__filename);

console.log(path.dirname(__filename));
console.log(path.basename(__filename));
console.log(path.extname(__filename));

console.log(path.parse(__filename));


// console.log(math.add(3, 3));
// Destructuring
console.log(add(5, 3)); 
console.log(subtruct(4, 2));
console.log(multiply(2, 3));
console.log(divide(6, 3));