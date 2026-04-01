export{};

let numbers:number[]=[4,6,8,10,12,14,16,18,20];

numbers.splice(3,1,100,200);
numbers.splice(3,1);
numbers.splice(3,0,100,200)

console.log(numbers)