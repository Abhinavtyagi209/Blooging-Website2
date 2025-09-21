const mongoose = require("mongoose");
const { Schema } = mongoose;

const blogschema = new Schema({
    title: {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true,
    },
    coverImage: {
        type: String,
        required: false
    },
    createdby: {
        type: Schema.Types.ObjectId,
        ref: "User", 
    },    
}, { timestamps: true });

const Blog = mongoose.model("Blog", blogschema);
module.exports = Blog;
