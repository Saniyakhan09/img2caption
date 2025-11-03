const express = require('express')
const connectTodb = require('../db/db')
require('dotenv').config()
const cookieParser = require('cookie-parser')
const route = require('../routes/userroute')
const postroute = require('../routes/post.route')
connectTodb();

const app = express()

app.use(express.json());
app.use(cookieParser())
app.use('/user',route)
app.use('/postroute',postroute)
module.exports = app