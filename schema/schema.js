const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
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
           Package:{
            type:String,
            required:true
           },
         
           Active:{
            type:Boolean,
            default:true
           },
           Payment:{
            type:Boolean,
            default:false
           }
     
})

module.exports = mongoose.model("Bookingschema",bookingSchema)