export{};

let numbers:number[]=[4,6,8];

let squarer=function(element, index, array){
    return element*element;
}

let squaredNumbers=numbers.map(squarer);
console.log(squaredNumbers)
