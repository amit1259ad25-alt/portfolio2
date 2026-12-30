const express = require("express")
const cors = require("cors")
const multer = require("multer");


const app = express() // create the server. 

app.use(express.json())  // using middleware to get the data from the req.body in json format

const upload = multer({
    storage : multer.memoryStorage(),
    limits: {
    fileSize: 20*1024*1024,   // 10mb limit for the file size
    },
})        // multer is middleware used to process the file 

app.use(cors())

module.exports = {app, upload}