const but = document.getElementById('stop');
function showtime(){
  const currentTime = new Date();
 // console.log(currentTime); aesa bhi likh skte h but read able ke liye niche wala use karte h

 const Time = `${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`;   
 //console.log(Time)   ;  //console me time ko print karane ke liye
 document.getElementById('time').innerText=Time;  // time ko screen pr print karane ke liye
}
//settime(()=>console.log("hello"),200); //(pahle arrow function,time in mili sec);  ek baar hi run print karega
//setInterval(()=>console.log("hello"),200); // again and again do this work
let interval = setInterval(showtime,1000);
but.addEventListener("click",()=>{
    clearInterval(interval); //click karne pr time rukna chahiye
})