const jwt = require("jsonwebtoken");
const secret = "abhinav";
function createToken(user)
{
    const payload = {
        _id : user._id,
        email:user.email,
        profileImage:user.profileImage,
        role : user.role
    }
    const token = jwt.sign(payload,secret);
    return token
}
function setToken(token)
{
    const payload = jwt.verify(token,secret)
    return payload;

}
module.exports = {createToken,setToken};