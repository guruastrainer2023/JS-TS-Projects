export{};

let numbers:number[]=[100, 200, 300, 400, 500];

let isBig=function(element:number, index:number, array:number[]){
    if(element>300)
        return true;

    return false;
}

let passedStatus=numbers.every(isBig);
console.log(passedStatus);

passedStatus=numbers.some(isBig)
console.log(passedStatus)
