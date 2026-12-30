const mongoose = require("mongoose")


const connectDB = async function(){
    
   await mongoose.connect(process.env.MONGO_URI); // placing here the connection string.

   console.log("connected to the sample database sucessfully ! ");
}

module.exports = connectDB