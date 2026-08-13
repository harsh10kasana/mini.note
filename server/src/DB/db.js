const mongoose=require('mongoose');

function connectDB(){
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("Connected to MongoDB");

    })
    .catch(err=>{
        console.log("Error connecting to DB");
        process.exit(1);

    })
    
}

module.exports=connectDB;