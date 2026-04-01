class Employee{
    id:number;
    name:string;
    basic:number;

    constructor(id:number, name:string, basic:number){
        this.id=id;
        this.name=name;
        this.basic=basic;
    }

    computeAllowance():number{
        return this.basic*0.35;
    }

    computeTax():number{
        return this.basic*0.1;
    }

    computeNetSalary():number{
        return this.basic+this.computeAllowance()-this.computeTax();
    }

}

class Manager extends Employee{
    employeeCount:number;

    constructor(id:number, name:string, basic:number,empCount:number){
        super(id,name,basic);
        this.employeeCount=empCount;
    }

    // overriding
    computeAllowance():number{
        return super.computeAllowance()+(this.employeeCount*200);
    }
}

let manager1=new Manager(102,"Ram",10000.00,10);

console.log(manager1.computeAllowance());
console.log(manager1.computeTax());
console.log(manager1.computeNetSalary())