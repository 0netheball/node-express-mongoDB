// 1. Import file system
const fsPromises = require('fs').promises;
const path = require('path');

// 2. Read file inside the folder
/*
fs.readFile('./files/starter.txt', 'utf8', (err, data) => {
  if (err) throw new Error; 
  console.log(data);
});
*/
fs.readFile(path.join(__dirname, 'files', 'starter.txt'), 'utf8', (err, data) => {
  if (err) throw new Error;
  console.log(data);
});
    // 1. toString() or 2. 'utf8' to read the data

// fs.writeFile(path.join(__dirname, 'files', 'reply.txt'), 'content', (err) => {
//   if (err) throw new Error;
//   console.log('write completed');

//   fs.appendFile(path.join(__dirname, 'files', 'reply.txt'), '\n\nAdd message', (err) => {
//     if (err) throw new Error;
//     console.log('Append completed');

//     // We want to rename the files, получается async матрешка
//     fs.rename(path.join(__dirname, 'files', 'reply.txt'), path.join(__dirname, 'files', 'newReply.txt'), (err) => {
//       if (err) throw new Error; 
//       console.log('Rename complete');
//     });
//   });
// });


console.log('Functions are asynchronous');


// exit on uncaught errors
process.on('uncaughtException', err => {
  console.log(`There was an uncaught error: ${err}`);
  process.exit(1);
});