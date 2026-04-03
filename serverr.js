
const fs = require('fs');
const htp = require("http");  //http alredy build in node js

const MyServer = htp.createServer((req,res)=>{ 
    const log = `${Date.now()} :${req.url} New Request Received\n`;
   fs.appendFile("server.txt",log,(error,data)=>{
     res.end("Hello From Server :");
   })
   
}); // jb hm create server ka use karte h requestListener ka use karte h jo incomming request ko process kar ske

MyServer.listen(8000,()=>{console.log("Server Started")})
 //${req.url}  ka use /about,/contact us, /home