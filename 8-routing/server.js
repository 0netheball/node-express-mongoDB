const express = require('express');
const app = express(); // server
const path = require('path');
const cors = require('cors');
const { logger } = require('./middleware/logEvents');
const errorHandler = require('./middleware/errorHandler');

const PORT = process.env.PORT || 3500;

// custom middleware logger
app.use(logger);

// 3. Third-party middleware
  // 3.1 Create whiteList
const whiteList = ['https://www.mysite.com', 'http://127.0.0.1:5000', 'http://localhost:3500']; 
  // 3.2 Create corsOptions following docs
const corsOptions = {
  origin: (origin, callback) => {
    if (whiteList.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  }, 
  optionsSuccessStatus: 200, 
}
app.use(cors(corsOptions));

// 1. built-in middleware

// 1.1 Browser sends raw data from FORM without JS; solves parsing raw data into convenient format; content-type: application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// 1.2 Get requests in json format from FORM with JS
app.use(express.json());

// 1.3 serve static files
app.use('/', express.static(path.join(__dirname, '/public'))); // :default
app.use('/subdir', express.static(path.join(__dirname, '/public'))); // custom to /subdir

// Provide a routes
app.use('/', require('./routes/root.js'))
app.use('/subdir', require('./routes/subdir'));  
app.use('/employees', require('./routes/api/employees.js'));  


app.get('/*path', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', '404.html'));
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.use(errorHandler);
// vs
app.all('/*path', (req, res) => {
  res.status(404); 
  if (req.accepts('html')) {
    res.sendFile(path.join(__dirname, 'views', '404.html'));
  } else if (req.accepts('json')) {
    res.json({ error: '404 Not Found'});
  } else {
    res.type('txt').send('404 Not Found');
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
