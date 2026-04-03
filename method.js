
const fs = require('fs');
const htp = require("http");  //http alredy build in node js
const url = require('url');

const MyServer = htp.createServer((req,res)=>{ 
    const log = `${Date.now()} :${req.method}:${req.url} New Request Received\n`;
   // req.url: This is the URL string from the incoming HTTP request (like /about?name=Rakesh), accessed from the req (request) object in a server created with Node.js.

//url.parse(): This method takes a URL string (like /profile?id=10) and converts it into an object containing different parts of the URL (such as pathname, query, etc.).
 const myUrl =url.parse(req.url,true);
 //console.log(myUrl);
   fs.appendFile("methodd.txt",log,(error,data)=>{
    switch(myUrl.pathname){ //req.url ki jagah myUrl.pathname jisse josearch kiya
        case'/' : 
        if(req.method==='GET')
            res.end("Home page");
        break;
        case '/signup':
            if(req.method==='GET') res.end('This is a signup Form');
            else if(req.method==='POST'){
                //DB Query
                res.end("success");
            }
        case'/about':
        //res.end("About Page");
        //1 st method
        const username = myUrl.query.myname;
        res.end(`Hii,${username}`);

        // 2nd method
        case "/search" :
        const search = myUrl.query.search_query;
        res.end("Here are you result for"+search);
 break;
        default :
        res.end("404 Not Found.....");
    }
     res.end("Hello From Server :");
   })
  //URL => uniform Resource Locator 
}); // jb hm create server ka use karte h requestListener ka use karte h jo incomming request ko process kar ske

MyServer.listen(8000,()=>{console.log("Server Started")})
 //${req.url}  ka use /about,/contact us, /home