require('dotenv').config()
const express = require("express");
const app = express();
const path = require("path")
const ejs = require('ejs')
const cookie = require('cookie-parser')
const port = process.env.PORT ;
const multer = require("multer")
const db =require('./db/db')

app.use(cookie())
app.use(express.urlencoded(  { extended: true,
        inflate: true,

        parameterLimit: 5000,
        type: "application/x-www-form-urlencoded",}))
app.set("view engine","ejs")
app.set('views', path.join(__dirname, '/views'))
app.use(express.static(path.join(__dirname,'partials')))
app.use(express.static(path.join(__dirname, "static")));
app.get("/",require(path.join(__dirname,'router/router.js')))
app.get("/booking/:id",require(path.join(__dirname,'router/router.js')))
app.get("/plans",require(path.join(__dirname,'router/router.js')))
app.get("/about",require(path.join(__dirname,'router/router.js')))
app.get("/contact",require(path.join(__dirname,'router/router.js')))
app.get("/booking",require(path.join(__dirname,'router/router.js')))
app.post("/booking", require(path.join(__dirname,'router/router.js')))
app.get("/admin", require(path.join(__dirname,'router/router.js')))
app.get("/admin/addadmin", require(path.join(__dirname,'router/router.js')))
app.post("/admin/addadmin", require(path.join(__dirname,'router/router.js')))
app.post("/admin/createpackage", require(path.join(__dirname,'router/router.js')))
app.post("/admin/updatepackage", require(path.join(__dirname,'router/router.js')))
app.post("/admin/deletepackage", require(path.join(__dirname,'router/router.js')))
app.get("/adminlogin", require(path.join(__dirname,'router/router.js')))
app.post("/adminlogin", require(path.join(__dirname,'router/router.js')))
app.post("/deletepass", require(path.join(__dirname,'router/router.js')))
app.post("/completedata", require(path.join(__dirname,'router/router.js')))
app.get("/adminregister", require(path.join(__dirname,'router/router.js')))
app.post("/adminregister", require(path.join(__dirname,'router/router.js')))
app.post("/adminlogout", require(path.join(__dirname,'router/router.js')))



app.listen(port,()=>{
    console.log(`listen from port no ${port}`);
});

