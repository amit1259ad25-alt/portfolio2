const mongoose = require("mongoose")

const imageSchema = mongoose.Schema({
    img_url: String,
    fileId: String, 
    filePath: String, 
    caption: String,
})


const imageModel = mongoose.model("images", imageSchema);


module.exports = imageModel;