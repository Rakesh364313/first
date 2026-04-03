function add(a,b){
    return a+b;
}

function sub(a,b){
    return a-b;
}

//module.exports ="Rakesh"  // to math.js me math ki value Rakesh ho jayegi


//module.exports = add;
// jb two ye jyada function ho tb
//module.exports = add;
// module.exports = sub; //aesa nhi likh skte h error dega or function overloading ho jayega
module.exports ={
     add,
     sub,

}



// export.add = (a,b)=>a+b;
// export.sub = (a,b)=> a- b;