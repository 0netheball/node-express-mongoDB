// npm modules
const { format } = require('date-fns');
const uniqid = require('uniqid');

// common core modules
const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');

const logEvents = async (message, logName) => {
  const date = `${format(new Date(), 'yyyyMMdd\tHH:mm:ss')}`;
  const id = `${uniqid.process()}`;
  const logItem = `${date}\t${id}\t${message}\n`;
  console.log(logItem);
  try {
    if (!fs.existsSync(path.join(__dirname, '..', 'logs'))) {
      await fsPromises.mkdir(path.join(__dirname, '..', 'logs'));
    }
    // appendFile also creates the file if it doesn't exists
    await fsPromises.appendFile(path.join(__dirname, '..', 'logs', logName), logItem);

  } catch (error) {
    console.error(error);
  }
}

// logger specifically for middleware
const logger = (req, res, next) => {
  logEvents(`METHOD: ${req.method}\tFROM: ${req.headers.origin}\tURL:${req.url}`, 'reqLog.txt')
  console.log(`${req.method}, ${req.path}`);
  next();
}

module.exports = {
  logEvents, 
  logger
};