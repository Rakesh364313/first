
const button = document.getElementById("searchbutton");

const input = document.getElementById("city-input");
console.log("I am Rakesh Prajapat");

async function getdata(cityName){
    const promise = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=53aced9a95924ffab7782719252206&q=${cityName}&aqi=yes`  //dynamic name insert karwane ke liye

    );
    return await promise.json(); //json me passs karne ke liye
}
button.addEventListener("click", async()=>{
    // const value = city.value;
    // getdata(value);
      const value = input.value;
      console.log("I am Rakesh Prajapat");
        const result = await getdata(value);
        console.log(result);
    
})



//http://api.weatherapi.com/v1/current.json?key=53aced9a95924ffab7782719252206 &q=London&aqi=yes


