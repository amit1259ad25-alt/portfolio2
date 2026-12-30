const mongoose = require("mongoose")

const postSchema = mongoose.Schema({
    "email" : {
        type: String, 
        required: [true, "email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,         // 1. The regex pattern
        "Please enter a valid email address", // 2. Custom error message if it fails
        ]
    },
    "message": String,
})

const postModel  = mongoose.model("data", postSchema)

module.exports = postModel