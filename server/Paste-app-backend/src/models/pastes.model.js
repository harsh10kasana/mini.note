const mongoose=require('mongoose');


const pasteSchema=new mongoose.Schema({
    title:String,
    content:String,
    createdAt:String,
    userId:{type:mongoose.Schema.Types.ObjectId,ref:'User'}
})

const pasteModel=mongoose.model('Paste',pasteSchema);

module.exports=pasteModel;