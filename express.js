// express in js me fs module,url, baar baar switch stateent se PATH,GET,POST,PATCH ko likhne ki need nhi h jaisa ki method.txt me banaya ta

const fs = require('fs');
const htp = require("http");  //http alredy build in node js


const express = require('express'); // express ko import kiya h

const app = express(); // ye jo app h vo intilized ho gya

app.get("/",(req,res)=>{ //(path,function)
    return res.send(`Hello From Home Page hyy ${req.query.myname} age ${req.query.age}`);
})

app.get("/about",(req,res)=>{
    return res.send("Hello From About Page");
})
app.listen(8000,()=>{console.log("Server Started")});
// ye bhi likhne ki need nhi h
// const MyServer = htp.createServer(app); // jb hm create server ka use karte h requestListener ka use karte h jo incomming request ko process kar ske

// MyServer.listen(8000,()=>{console.log("Server Started")})
 //${req.url}  ka use /about,/contact us, /home