function add(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
    }
}
console.log(add(2)(3)(4));

function sendAutoEmail(to){
    return function(subject){
        return function(body){
           console.log(`sending Email to${to} with subject${subject} :${body}`)
        }
    }
}

let step1 = sendAutoEmail("piyushgarg@gmail.com");
let step2 = step1("new order confirmation")

step2("Hey Rakesh ,Here is Something For you");




