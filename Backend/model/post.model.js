const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
    image:{
        type:String
    },
    caption:{
        type:String
    },
    user:{
       type : mongoose.Schema.Types.ObjectId,
       ref:"User"
    }
})

const Postmodel = mongoose.model('post',postSchema);

module.exports = Postmodel;