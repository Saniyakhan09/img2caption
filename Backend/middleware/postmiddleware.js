const jwt = require('jsonwebtoken')
const usermodel = require('../model/user.model')

async function verify(req,res,next){
const token = req.cookies.token;
try{
   if(!token){
    return res.status(401).json({
        message:"tokenn not found"
    })
}

const decoded = jwt.verify(token,process.env.JWT_SECRET);

const user = await usermodel.findById(
    decoded.id
)
req.user = user;
next(); 

}
catch(err){
    return res.status(400).json({
        message:`err ${err}`
    })
}

}

module.exports = verify