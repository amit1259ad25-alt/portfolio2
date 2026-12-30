const {ImageKit} = require("@imagekit/nodejs");


const imagekitClient= new ImageKit(
    {
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    }
)

const UploadFile = async function(buffer) {
     const result = await imagekitClient.files.upload({
        file: buffer.toString("base64"),
        fileName: "img.jpg"  /* give */
    })
    return result
}



module.exports = UploadFile;