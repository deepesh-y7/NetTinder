
const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    firstName :{
        type : String
    },
    lastName :{
        type : String
    },
    email :{
        type: String,
    unique: true,
    required: true,
    trim:true
    },
    password :{
        type : String
    },
   age: {
      type: Number,
      required: true,
      min: 18,
      max: 24,
      set: val => Math.floor(val),          // save rounded age
      get: val => `${val} years`,                     // createdAt + updatedAt
    },
    
  
    
})

const userModel = mongoose.model('User', userSchema)

module.exports = userModel

