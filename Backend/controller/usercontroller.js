const usermodel = require('../model/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


async function register(req,res) {
    const {username,password} = req.body;

    const isexistuser = await usermodel.findOne({username});

    if(isexistuser){
       return res.status(400).json({
          message:"user already exist"
       })
    }
    const hash =await bcrypt.hash(password,10);


    const user = await usermodel.create({username,password:hash})

    const token = jwt.sign({id:user._id,username:user.username}, process.env.JWT_SECRET);
      

    res.cookie('token',token, {
        http:"true",
        Samesite:'true',
        MaxAge:24*60*60*1000,
        secure:true
    })

    return res.status(200).json({
        message:"user registered",
        token,
        user

    })


}


// login

async function login(req,res){
try{
    const {username,password} = req.body;
const user = await usermodel.findOne({username}) 
if(!user){
    return res.status(400).json({
        message:"user not found, register first"
    })
}

const passwordcheck = await bcrypt.compare(password,user.password)


if(!passwordcheck){
    return res.status(400).json({
        message:"invalid passowrd"
    })
}

const token = jwt.sign({id:user._id,username:user.username}, process.env.JWT_SECRET)

res.cookie('token',token,{
    http:"true",
    secure:"true",
    MaxAge:1000*60*60*24,
    sameSite:true
})

    return res.status(200).json({
        message:"user logged in succesfully",
        user,
        token
    })


}catch(err){
    return res.status(400).json({
        message:`err ${err}`
    })
}
}


module.exports = {register,login};