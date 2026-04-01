interface Person{
    firstName:string,
    lastName:string,
    sayHello:()=>string
}

var customer:Person={
    firstName:"Shruthi",
    lastName:"Menon",
    sayHello:function(){
        return this.firstName+" "+ this.lastName + " is a Customer";
    }
}





console.log(customer.sayHello())

var employee:Person={
    firstName:"Manoj",
    lastName:"Agarwal",
    sayHello:function(){
        return this.firstName+" "+this.lastName+" is an Employee"
    }
}

console.log(employee.sayHello())