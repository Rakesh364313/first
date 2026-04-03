function main(){
    const name = "Rakesh Prajapat";
    function sayMyname(){
        console.log(name);
    }
    sayMyname();
}
main();  
// 2 nd method to declear

function main1(){
    const name1 = "Rakesh Prajapat";
    function sayMyname1(){
        console.log(name1);
    }
    return sayMyname1;
}
let fn= main1(); // ab jb bhi fn() ko call karenge to yh main() ki tarah hi kaam karega
fn();
fn();


function adder(num){
    function add(b){
        console.log(num+b);
    }
    return add;
}
const addTo5 = adder(5);
const addTo10 = adder(10);
addTo5(2); // answer 7
addTo5(10) // answer 15
addTo10(10); // answer 20

const MyName = document.getElementById("raku");
const butt = document.getElementById("kuli");

function makeTextSizer(size){
    function changeSize(){
        MyName.style.fontSize =`${size}px`;
    }
    return changeSize;
}
const size12 = makeTextSizer(12);
const size50 = makeTextSizer(50);
const size70 = makeTextSizer(70);
const size80 = makeTextSizer(80);
butt.addEventListener("click",size12);



