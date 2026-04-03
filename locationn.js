const but = document.getElementById("raku");
async function getdata(lat,long){
    const promise = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=53aced9a95924ffab7782719252206&q=${lat},${long}&aqi=yes`  //dynamic name insert karwane ke liye

    );
    return await promise.json(); //json me passs karne ke liye
}
async function gotLocation(position){
  const result= await getdata(position.coords.latitude,position.coords.longitude);
  console.log(result);
}

function failedToGett(){
    console.log("There Was Some Issue");
}
but.addEventListener("click",async ()=>{
    const result=navigator.geolocation.getCurrentPosition(gotLocation,failedToGett); //(sucess,failed) in brekit of  getCurrentPosition
    console.log(result);
    
})