const {check} = require("./middleware/auth.js")
const path = require("path")
const User = require("./model/user.js")
const Blog  = require("./model/blog.js");
const blogRouter = require("./Router/blog.js")
const Router = require("./Router/user.js")
const mongoose = require("mongoose")
const express = require("express");
mongoose.connect("mongodb://127.0.0.1:27017/blogify-2").then(console.log("Succesfully Connected"));
const { runInNewContext } = require("vm");
const cookieParser = require("cookie-parser");
const app = express();
app.set("view engine","ejs")
app.set("views",path.resolve("./view"))
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.use(check("token"));
app.use(express.static(path.join(__dirname, "public")));
app.set(express.static(path.resolve("./public")))
app.get("/home",async(req,res)=>{
    if(!req.user ) res.render("home",{
        allblog : [],
    })
    const blogs = await Blog.find({createdby : req.user._id});
    res.render("home",{
        user : req.user,
        allblog : blogs
    })
})
app.use("/user",Router);
app.use("/blog",blogRouter);
const Port = 2000;
app.listen(Port,()=>{
    console.log("Server Started");
});

