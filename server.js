const htp = require("http");  //http alredy build in node js

const MyServer = htp.createServer((req,res)=>{ 
    console.log(req.headers);
  console.log("New Request Recevied") ; //jb webside ko serch karte h to response me ye print hoga
   res.end("Hello From Server :");
}); // jb hm create server ka use karte h requestListener ka use karte h jo incomming request ko process kar ske

MyServer.listen(8000,()=>{console.log("Server Started")})


