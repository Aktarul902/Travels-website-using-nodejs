const mongoose = require("mongoose")
mongoose.connect("mongodb://localhost:27017/Booking")
const db =  mongoose.connection
db.on('connected',()=>{
    console.log('connection successfull')
})
db.on('error',(err)=>{
    console.log(err)
})
db.on('disconnected',()=>{
    console.log('disconnected')
})
module.exports = db