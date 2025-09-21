const {createToken} = require("../service/Authentication.js"); 
const multer = require("multer")
const {check} = require("../middleware/auth.js")
const bloger = require('../model/blog.js');
const express = require("express");
const path = require('path');
const Router = express.Router();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads`));
  },
  filename: function (req, file, cb) {
  const fileName = `${Date.now()} - ${file.originalname}`
  cb(null,fileName)
  }
})
const upload = multer({ storage: storage })
Router.get("/add-new",(req,res)=>{
    return res.render("blog");
})
Router.post("/",upload.single('coverImage'),async(req,res)=>{
   const {title , body} = req.body;
   console.log(req.user)
   if (!req.user) {
        return res.status(401).send("Unauthorized: req.user not found");
    }
    const blog = await bloger.create({
        title,
        body,
        coverImage: `/uploads/${req.file.filename}`,
        createdby : req.user._id
    })
    console.log(blog)
    return res.redirect("/home")
})
module.exports = Router