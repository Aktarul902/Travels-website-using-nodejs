const mongoose = require('mongoose')
const priceSchema = new mongoose.Schema({
    Price:{
        type:String,
        required:true,
    },
    Category:{
        type:String,
        required:true,
    }
})
module.exports = mongoose.model('price',priceSchema)