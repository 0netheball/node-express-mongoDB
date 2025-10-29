const http = require('http');
const path = require('path');
const fs = require('fs');
const fsPromises = require('fs').promises; 

const EventEmitter = require('node:events');

const logEvents = require('./logEvents');

class Emitter extends EventEmitter {};
const myEmitter = new Emitter();

myEmitter.on('log', (message, fileName) => logEvents(message, fileName));

// 1. We need to define a port for our web server = HOST PORT or our PORT
const PORT = process.env.PORT || 3500;

const serveFile = async (filePath, contentType, response) => {
  try {
    const rawData = await fsPromises.readFile(filePath, !contentType.includes('image') ? 'utf8' : '');
    const data = 
      contentType === 'application/json' 
      ? JSON.parse(rawData) 
      : rawData;
    response.writeHead(
      filePath.includes('404.html') ? 404 : 200, 
      { 'Content-Type': contentType}
    );
    response.end(data);
  } catch (err) {
    console.log(err);
    myEmitter.emit('log', `${err.name}\t${err.message}`, 'errLog.txt');
    response.statusCode = 500; // server error
    response.end();
  }
}
// 2. Create a server using http
const server = http.createServer((request, response) => {
  console.log(request.url, request.method);
  myEmitter.emit('log', `${request.url}\t${request.method}`, 'regLog.txt');

  // 2.1 Extract extention of url
  const extension = path.extname(request.url); // !== '/'
  
  let contentType; 
  
  // 2.2 Connect url extension with Content-Type 
  switch (extension) {
    case '.css': 
      contentType = 'text/css';
      break; 
    case '.js':
      contentType = 'text/javascript';
      break; 
    case '.json': 
      contentType = 'application/json';
      break;
    case '.jpg':
       contentType = 'image/jpeg'; 
       break;
     case '.png':
       contentType = 'image/png'; 
       break;
     case 'txt': 
       contentType = 'text/plain';
       break;
     default: contentType = 'text/html';
  }
  
  // 2.3 Define filePath depends on content-type & url
  let filePath = 
    contentType === 'text/html' && request.url === '/'
      ? path.join(__dirname, 'views', 'index.html')
      : contentType === 'text/html' && request.url.slice(-1) === '/'
        ? path.join(__dirname, 'views', request.url, 'index.html')
        : contentType === 'text/html'
          ? path.join(__dirname, 'views', request.url)
          : path.join(__dirname, request.url)
  // 2.4 If we are not inside the folder & not inside a folder then add .html
  if (!extension && request.url.slice(-1) !== '/') filePath += '.html';

  const fileExists = fs.existsSync(filePath);

  // 3. Serve the filePath or redirect to another page
  if (fileExists) {
    serveFile(filePath, contentType, response);
  } else {
    switch (path.parse(filePath).base) {
      case 'old-page.html':
        response.writeHead(301, { 'location': '/new-page.html'}); // 301 - old page, redirect
        response.end();
        break;
      case 'www-page.html': 
        response.writeHead(301, { 'location': '/'});
        response.end();
        break;
      default: 
        // serve a 404 response
        serveFile(path.join(__dirname, 'views', '404.html'), 'text/html', response);
    }
  }
});

// 4. 
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
