export{};

let numbers:number[]=[4,6,8,10,12];

let totalFinder=function(a:number,b:number){
    return a+b;
}

let total1=numbers.reduce(totalFinder);
console.log(total1);

let total2=numbers.reduceRight(totalFinder);
console.log(total2);