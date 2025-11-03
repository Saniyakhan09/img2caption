const mongoose = require('mongoose')

async function connectTodb(){
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log(" Connected to db successfully")
    } catch (err) {
        console.error(` Database connection error: ${err.message}`)
    }
}

module.exports = connectTodb