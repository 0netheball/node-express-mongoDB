const User = require('../model/User');
const bcrypt = require('bcrypt');

// define handler 
const createUser = async (req, res) => {
  const { username, password } = req.body; 
  if (!username || !password) return res.status(400).json({ "message": 'Username and password are required.'});

  // check for duplicate username in the db
  const duplicate = await User.findOne({ username: username }).exec();
  if (duplicate) return res.sendStatus(409); // Conflict

  try {
    // encrypt the password 
    const hashedPassword = await bcrypt.hash(password, 10); 

    // create and store the new user
    const result = await User.create({ 
      "username": username, 
      "password": hashedPassword 
    }); 
    console.log(result);
      // Another way to create user
    // const newUser = new User(); 
    // newUser.username = username; 
    // newUser.password = hashedPassword; 
    // const result2 = await newUser.save();
      // 3rd way 
    // const newUser = new User({
    //   username: username, 
    //   password: hashedPassword, 
    // });
    // const result3 = await newUser.save();

    res.status(201).json({ 'success': `New user ${username} created`});
  } catch (err) {
    res.status(500).json({ "message": err.message });
  }
}

module.exports = {
  createUser,
}