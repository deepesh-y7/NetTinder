
const mongoose = require('mongoose')

const connectDb = async()=>{
    await mongoose.connect('mongodb+srv://deepesh:deepesh@nettinder.wzxztmq.mongodb.net/NetTinder')
}

module.exports = connectDb