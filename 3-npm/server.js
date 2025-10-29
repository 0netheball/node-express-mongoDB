// import a custom module
const logEvents = require('./logEvents');

// import events common core module
const EventEmitter = require('node:events');

class MyEmitter extends EventEmitter {}; 

// initialize an object
const myEmitter = new MyEmitter();

// add listener for the log event
myEmitter.on('log', (message) => logEvents(message));

// omit the event and test this out
setTimeout(() => {
  // Emit event (emit = tell, first arg = channel)
  myEmitter.emit('log', 'Log event emitted!');
}, 1000);