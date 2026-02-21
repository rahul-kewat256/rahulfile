const express=require("express");
const app=express();

const cookieParser= require("cookie-parser");
app.use(cookieParser());

const bcrypt=require("bcrypt");

app.get("/",(req,res)=>{
    res.cookie("name","ketul nishad");
    res.send("done")
})
app.get("/read",(req,res)=>{
    console.log(req.cookies);
    res.send("read page");
})
app.get("/salt",(req,res)=>{
    bcrypt.genSalt(10,function(err,salt){
        bcrypt.hash("polololo",salt),function(err,hash){
            console.log(hash);
        }
    })
})
app.listen(3000)