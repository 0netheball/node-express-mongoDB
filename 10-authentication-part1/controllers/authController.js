const usersDB = {
  users: require('../model/users.json'), 
  setUsers: function (data) { this.users = data }, 
}
const bcrypt = require('bcrypt');

const loginUser = async (req, res) => {
  const { username, password } = req.body; 
  if (!username || !password) return res.status(400).json({ "message": 'Username and password are required'});

  // find user that is sent in
  const foundUser = usersDB.users.find(person => person.username === username);
  if (!foundUser) return res.sendStatus(401); // Unathorized

  // evaluate password
  const matchPassword = await bcrypt.compare(password, foundUser.password);
  if (matchPassword) {
    // create JWT
    res.json({ "success": `User ${username} is logged in`});
  } else {
    res.sendStatus(401);
  }
}

module.exports = {
  loginUser,
}; 