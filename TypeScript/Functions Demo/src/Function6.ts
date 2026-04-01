//Ananymous Function
export {};

var welcome=function(){
    return "Hello How are you?"
}

var greeting=function(name:string){
    return "Hello "+ name.toUpperCase()+ " How are you?"
}

console.log(welcome());
console.log(greeting("John"));