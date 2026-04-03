const button = document.getElementById("clickButton");
const user = document.getElementById("username");
const names = document.getElementById("rakesh");
button.addEventListener("click",()=>{
    const value = user.value;
    console.log(value);
    localStorage.setItem("name",value);
})

window.addEventListener("load",()=>{
    const value = localStorage.getItem("name");
    names.innerText=value;
})