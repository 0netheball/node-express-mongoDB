const { logEvents } = require('./logEvents');

const errorHandler = (err, req, res, next) => {
  logEvents(`${res.name}: ${err.message}`, 'errLog.txt')
  console.log(err.stack);
  res.status(500).send(err.message);
}

module.exports = errorHandler; 