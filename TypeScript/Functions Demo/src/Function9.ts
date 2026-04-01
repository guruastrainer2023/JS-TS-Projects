// Function Overloading

export {};

function display(s:string):void;  // Function signature
function display(n:number,s?:string):void; // Function signature

function display(x:any, y?:any){
    console.log(x);
    console.log(y);
}

display(125)
display(300,'hello');

