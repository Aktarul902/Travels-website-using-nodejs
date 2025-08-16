require("dotenv").config()
const express = require("express")
const multer = require('multer')
const router = express.Router();
const path = require('path')
const db =require('../db/db')
const bookingSchema = require("../schema/schema")
const packageSchema = require("../schema/packageschema")
const adminSchema = require("../schema/adminSchema")
const jwt = require('jsonwebtoken')
const auth =(req,res,next)=>{
       try {
             
             const token = req.cookies.admin
             const verifyuser = jwt.verify(token,"mynameisaktaruljamanmondaliamaprogrammer");
             next()
              
       } catch (error) {
              res.status(401).redirect("/adminlogin")
       }
}
const authbooking =async(req,res,next)=>{
       try {

             
              if(req.cookies.booking == req.params.id){
                     
                     next()
              }else{

                     res.redirect(`/${req.params.id}`)
              }
       } catch (error) {
              console.log(error)
       }
}
router.get("/",async(req,res)=>{
       try {
              const data= await packageSchema.find()
              res.render("index",{
                     data
              })
              
       } catch (error) {
              
       }
})
router.get("/booking/:id",async(req,res)=>{
    
       // res.render("beforepayment")
       console.log(req.params.id)
       try {
              const data= await bookingSchema.findOne({_id:req.params.id})
              console.log(data)
       
              
              
              if (!data.Active){
                    
                     res.render("beforepayment",{
                            data:data
                     })
                     console.log(data.Active)
              }else if(data.Active){
                     res.render("beforepayment",{
                            data:data
                     })
              }
     
                     // console.log(data)
           
              
              
       } catch (error) {
              console.log('error')
              res.redirect("/")
       }
})
router.get("/plans",async(req,res)=>{
       try {
              const data= await packageSchema.find()
              res.render("plans",{
                     data
              })
              
       } catch (error) {
              
       }
})
router.get("/about",(req,res)=>{
       res.render("about")
})
router.get("/contact",(req,res)=>{
       res.render("contact")
})
router.get("/booking",async(req,res)=>{
         res.render("booking")
    

})
router.get("/admin/addadmin",(req,res)=>{
       res.render("addadmin")
})
router.get("/adminlogin",(req,res)=>{
       res.render("login")
})
router.post("/admin/addadmin",async(req,res)=>{
      try {
       const {Name,Email,Phonenumber,Password,Role} = req.body
       const data = new adminSchema({Name,Email,Phonenumber,Password,Role})
       await data.save()
     
       res.status(201).redirect("/admin")
      } catch (error) {
       res.status(404).redirect("/admin/addadmin")
      }
})

router.get("/admin",auth,async(req,res)=>{
       try {
         
              const data = await bookingSchema.find()
              const Data = await adminSchema.find()
              if(data){
                     console.log(data)
                     res.status(201).render("admin",{
                            data:data,
                            Data:Data
                     })
                  
             
              }else{
                     
                     res.redirect("/")
              }
              
       } catch (error) {
              res.status(501)

            
       }
})
router.post('/admin/createpackage',async(req,res)=>{
       try {
              const {Price,Category}= req.body
              const pricedata = new packageSchema({Price,Category})
              await pricedata.save()
              res.redirect('/admin')
              
       } catch (error) {
             
              res.status(501).redirect('/')
       }
})
router.post('/admin/updatepackage',async(req,res)=>{
       try {
              const {Price,Category} =req.body
              const pricedata = await packageSchema.findOneAndUpdate({Category }, {  Price})
             
              res.redirect('/admin')
              
       } catch (error) {
              
              res.status(501).redirect('/')
       }
})
router.post('/admin/deletepackage',async(req,res)=>{
       try {
              const {Price,Category} =req.body
              const pricedata = await packageSchema.findOneAndDelete({Category })
           
              res.redirect('/admin')
              
       } catch (error) {
           
              res.status(501).redirect('/')
       }
})
router.post("/booking",async(req,res)=>{
       try {
      
       const {Name,Email,Phonenumber,Package} = req.body
     
 
       const booking = new bookingSchema({
              Name,
              Email,
              Phonenumber,
              Package,
            
       })
    
   
       
       await booking.save()
       res.status(201).redirect(`/booking/${booking._id}`)
     } catch (error) {
            
             res.status(501).redirect('/booking')
       }

})
router.post("/adminlogin",async(req,res)=>{
       try {
      console.log(req.body)
       const {Email,Password,} = req.body
       const logindata = await adminSchema.findOne({Email})
        if(Password == logindata.Password){
              console.log(logindata)
              const token = jwt.sign({id:logindata._id},"mynameisaktaruljamanmondaliamaprogrammer")
              res.cookie(`admin`,token,{
                     // expires:new Date(Date.now + 14400000),
                     httpOnly:true
              })
              console.log(token)
              res.redirect('/admin')
             
        }else{
            res.redirect('/adminlogin')
        }
     
    
     } catch (error) {
             console.log(error)
             res.status(501).redirect('/adminlogin')
       }

})
router.post("/deletepass",async(req,res)=>{
       try {
              const {Name} =req.body
              const data = await bookingSchema.findOneAndDelete({Name})
              res.redirect("/admin")
       } catch (error) {
            res.send(error)  
       }
})
router.post("/completedata",async(req,res)=>{
       try {
              const {Name,Email,Phonenumber,Package} =req.body
             const data = await bookingSchema.findOne({Email})
              const {Active ,Payment} = data
              console.log(data)
              
              if( Active){
                     
                     const sdata = await bookingSchema.findOneAndUpdate({Email},{Active:false,})
                     
                     res.redirect("/admin")
              }else if ( !Active && !Payment ){
                     const ndata = await bookingSchema.findOneAndDelete({Email})
                     
                      res.redirect("/admin")
              }
              else{

                  
                     res.redirect("/admin")
              }
       } catch (error) {
           console.log("error") 
           console.log(error)
           res.redirect("/")
       }
})
router.get("/adminregister",(req,res)=>{
res.render("register")
})
router.post("/adminregister",async(req,res)=>{
       try {
               console.log(req.body)
       const {Name,Email,Phonenumber,Password,Key} = req.body
      const Role = "superadmin"
      const secretkey ='mynameisaktarul@76'
      console.log(Key + secretkey) 


      if(req.body.Key == secretkey){
             console.log(secretkey)
             const data = new adminSchema({Name,Email,Phonenumber,Password,Role:Role})
             await data.save()
           console.log(data)
             res.status(201).redirect("/adminlogin")
      }else {

             res.redirect("/adminregister")
      }
      } catch (error) {
       
       res.status(404).redirect("/adminregister")
      }
})
router.post("/adminlogout",(req,res)=>{
       res.clearCookie("admin")
       
       res.redirect("/")
})
// router.get("*",(req,res)=>{
//        res.render("error")
// })


module.exports = router