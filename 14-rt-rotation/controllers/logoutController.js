const User = require('../model/User');


const logoutUser = async (req, res) => {
  // On client (frontend) also delete the accessToken 
  const cookies = req.cookies; 
  if (!cookies?.jwt) return res.sendStatus(204); // Successful, No Content

  const refreshToken = cookies.jwt; 

  // Is refreshToken in db
  const foundUser = await User.findOne({refreshToken: refreshToken}).exec(); // returns the document from db
  if (!foundUser) {
    res.clearCookie('jwt', { 
      httpOnly: true, 
      sameSite: 'None', 
      secure: true 
    }); // secure: true - only serves on https (it's on production)
    return res.sendStatus(204);
  }

  // Delete refreshToken in db
  foundUser.refreshToken = foundUser.refreshToken.filter(rt => rt !== refreshToken);
  const result = await foundUser.save();
  console.log(result);

  res.clearCookie('jwt', { httpOnly: true, sameSite: 'None', secure: true }); // secure: true - only serves on https (it's on production)
  res.sendStatus(204);
}

module.exports = { logoutUser }; 