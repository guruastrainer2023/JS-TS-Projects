export{};

let numbers:number[]=[100, 200, 300, 400, 500];

let consumer=function(element, index, array){
    console.log(element)
}

numbers.forEach(consumer);