var findSquare=(a)=>{
    return a*a;
}

var findSquare1=(a)=>a*a;

var findSquare1=a=>a*a; //ES6

console.log(findSquare(5));
//----------------------------------------------------------

//ES5
function Employee(a,b){
    this.name=a;
    this.age=b;
    var that=this;
    function printDetails(){
        console.log(that.name+"-"+that.age)
    }

    new printDetails();
}

new Employee("Raju", 26)

//ES6
function Employee1(a,b){
    this.name=a;
    this.age=b;
   
    var printDetails=()=>{
        console.log(this.name+"-"+this.age)
    }

    printDetails();
}
new Employee1("Devika", 30)