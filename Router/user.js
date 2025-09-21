const {createToken} = require("../service/Authentication.js"); 
const express = require("express");
const Router = express.Router();
const User = require("../model/user.js");
Router.get("/login",(req,res)=>
{
    return res.render("login");
})
Router.get("/signin",(req,res)=>
{   console.log("hey");
    return res.render("signin");
})
Router.post('/signup', async (req, res) => {
  const { fullName, email, password } = req.body;
  console.log(req.body);
const user =  await User.create({
    fullName,
    email,
    password,
  });
 console.log(await User.find({fullName}))
 const user1 = User.find({email : user.email})
  return res.redirect("/user/signin");
});
Router.post("/signin", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.matchPassword(email, password);
  if (!user) {
    return res.status(401).render("signin", { error: "Invalid email or password" });
  }
  console.log("User logged in:", user);
   const a = createToken(user);
 return res.cookie("token", a, { httpOnly: true }).redirect("/home");
});
Router.get("/logout",(req,res)=>{
  console.log("hello");
  return res.clearCookie("token").redirect("/home");
})
module.exports = Router;

