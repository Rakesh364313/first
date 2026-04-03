const file = require("fs"); // fs is inbuild file in node js
// this is sync call......Blocking.....
//file.writeFileSync("./file.txt","I Am Rakesh Prajapat");  //(file name, file ke ander jo likhana h use likh do)


//Async....Non-Blocking.... 
//file.writeFile("./file.txt","This is Async Function " ,(err)=>{}); // isme aage callback function bhi likhna pdta h

// const result= file.readFileSync("./fileread.txt","utf-8");
// console.log(result);


//Async file read => ye kuchh bhi return nhi karta h call back function se aap result print karwa skte ho
// file.readFile("./fileread.txt","utf-8",(err,result)=>{
//     if(err){
//         console.log("Error",err)
//     }
//     else{
//         console.log(result);
//     }
// })

file.appendFileSync("./file.txt",new Date().getDate().toLocaleString());  //(file name , string do you want to insert in this file)
// file ko copy karne ke liye(file name,new file jisme copy ko print karna chahte ho)
file.cpSync("./file.txt","./filee.txt");
  
//file ko delet karne ke liye
file.unlinkSync("./filee.txt");



//blocking me upar se start hokar niche tk number wise print hoga
console.log("1");
const result= file.readFileSync("./fileread.txt","utf-8");
console.log(result);
console.log("2");

//Non-Blocking....
console.log("1");
file.readFile("./fileread.txt","utf-8",(err,result)=>{
    if(err){
        console.log("Error",err)
    }
    else{
        console.log(result);
    }
})
console.log("2");


// const os = require("os");
// console.log(os.cpus().length); // 8 cpu ki lenght batayega



