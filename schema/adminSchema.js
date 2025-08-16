const mongoose = require('mongoose')
const adminSchema = new mongoose.Schema({
   Name:{
            type:String,
            required:true
           },
           Email:{
            type:String,
            required:true
           },
           Phonenumber:{
            type:Number,
            required:true
           },
            Password:{
            type:String,
            required:true
           },
            Role:{
            type:String,
            required:true
           },
          
})
module.exports = mongoose.model('admindb',adminSchema)