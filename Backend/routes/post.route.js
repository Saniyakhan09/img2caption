const express = require('express')
const postroute = express.Router()
const post = require('../controller/postcontroller')
const postmiddleware = require('../middleware/postmiddleware')
const multer = require('multer')
//protected api
const upload = multer({storage:multer.memoryStorage()})
postroute.post('/post',upload.single("image"),postmiddleware,post)

module.exports = postroute;