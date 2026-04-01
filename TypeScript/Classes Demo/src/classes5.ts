export {};

class Employee{
    private id:number;
    private name:string;
    protected basic:number;

    constructor(id:number, name:string, basic:number){
        this.id=id;
        this.name=name;
        this.basic=basic;
    }

    public computeNetSalary():number{
        return this.basic+(this.basic*0.35)+(this.basic-0.1)
    }
}

class Manager extends Employee{
    private employeeCount:number;

    constructor(id:number, name:string, basic:number, empCount:number){
        super(id,name,basic);
        this.employeeCount=empCount;
    }

    public computeNetSalary():number{
        return this.basic+(this.basic*0.35)+(this.basic-0.1)+(this.employeeCount*200);
    }
}

var emp=new Employee(101,"Ram", 10000.00);
console.log(emp.computeNetSalary());

var mngr=new Manager(102,"John",10000.00, 10);
console.log(mngr.computeNetSalary());
