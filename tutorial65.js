//synchronous or blocking
// -line by line execution

//  Asynchronous or non-blocking
// -line by line execuction not guaranteed
// -callbacks will fire

const fs = require("fs");  //yha output me this is massage phle print ho rah h kyuki fs.readFile ko read hone me time lgta h utne me callback will fire
let text = fs.readFile("rakesh.txt","utf-8",(error,data)=>{
    console.log(error,data);
});
console.log("This is a message"); 
