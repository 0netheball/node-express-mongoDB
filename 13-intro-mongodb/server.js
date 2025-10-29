require('dotenv').config(); // load .env variables
const express = require('express');
const app = express(); // server
const path = require('path');
const cors = require('cors');
const corsOptions = require('./config/corsOptions.js');
const { logger } = require('./middleware/logEvents');
const errorHandler = require('./middleware/errorHandler');
const verifyJWT = require('./middleware/verifyJWT.js');
const cookieParser = require('cookie-parser');
const credentials = require('./middleware/credentials.js');
const mongoose = require('mongoose');
const connectDB = require('./config/dbConn.js');

// connect to MongoDB
connectDB(); 

const PORT = process.env.PORT || 3500;

app.use(logger);

// Handle options credentials check - before CORS!
// and fetch cookies credentials requirement 
app.use(credentials)

app.use(cors(corsOptions));

app.use(express.urlencoded({ extended: true }));

app.use(express.json()); 

// middleware for cookies
app.use(cookieParser());

app.use('/', express.static(path.join(__dirname, '/public')));

app.use('/', require('./routes/root.js'));
app.use('/register', require('./routes/register.js'));  
app.use('/auth', require('./routes/auth.js'));
// put refresh.js before verifyJWT, bz it issued a new AT
app.use('/refresh', require('./routes/refresh.js'));
app.use('/logout', require('./routes/logout.js'));

// verifyJWT inspect AT to get access to routes
app.use(verifyJWT); // it works as a waterfall 
app.use('/employees', require('./routes/api/employees.js'));

app.get('/*path', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', '404.html'));
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.use(errorHandler);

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

mongoose.connection.once('open', () => {
  console.log('Connected to MongoDB'); 
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
