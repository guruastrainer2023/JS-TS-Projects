// Lambda Functions
export {};

var square=(x:number)=>{
    console.log(x*x)
}

square(10);

var cube1=(x:number)=>{
    return x*x*x;
}

cube1(10);

var cube2=(x:number)=> x*x*x;
cube2(10);


var cube3=x=>x*x*x;
cube3(20);