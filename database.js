 const mongoose = require('mongoose');
 require('dotenv').config()
  async function database() {
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log(process.env.MONGODB_URL);
        console.log("Database Connected Successfully");
        }
        catch(err){
    console.log("Something error",err)
    }

    }
   module.exports=database 