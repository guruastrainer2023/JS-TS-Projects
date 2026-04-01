export {};

class Employee{
   

    constructor(private id:number, private name:string, protected basic:number){
        this.id=id;
        this.name=name;
        this.basic=basic;
    }

    public computeNetSalary():number{
        return this.basic+(this.basic*0.35)+(this.basic-0.1)
    }
}

var emp=new Employee(101,"Ram", 10000.00);
console.log(emp.computeNetSalary());