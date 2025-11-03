const Postmodel = require('../model/post.model')
const generateCaption = require("../service/ai.service")

async function post(req,res){
const file = req.file;
const base64mage = Buffer.from(file.buffer).toString('base64')
const caption  =  await generateCaption(base64mage)
return res.status(200).json({
    caption
})
}

module.exports = post;