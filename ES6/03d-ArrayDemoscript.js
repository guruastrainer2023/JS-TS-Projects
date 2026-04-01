let array=[5,3,1,4,2];

function process(a,b){
    return a+b;
}

function maxProcess(a,b){
    if(a>b)
        return a;
    else
        return b;    
}

function minProcess(a,b){
    if(a>b)
        return b;
    else
        return a;    
}


let sum=array.reduce(process);
let max=array.reduce(maxProcess);
let min=array.reduce(minProcess);

console.log(`The Total is ${sum}`);
console.log(`The Max is ${max}`);
console.log(`The Min is ${min}`);


var names=["John David", "Rahul", "Pooja","Uma", "Devi"];


let emps=[
   {
       "id":101,
       "name":"Shalini",
       "salary":5000
   },

   {
    "id":102,
    "name":"Pooja",
    "salary":7000
},

{
    "id":103,
    "name":"Uma",
    "salary":4000
},

{
    "id":104,
    "name":"Reshmi",
    "salary":2000
},

]