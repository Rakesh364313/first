console.log("Hello World");
const fs = require("fs");
let text = fs.readFileSync("a.txt","utf-8");
text = text.replace("rakesh","Rohan");
console.log("The content of the file is....");
console.log(text);

console.log("Creating a new file....");
fs.writeFileSync("rakesh.txt",text);