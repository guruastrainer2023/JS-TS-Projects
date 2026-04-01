export{}

interface IPerson{
    name:string;
    age:number;
    display:()=>void;
}

class Employee implements IPerson{
    name:string;
    age:number;
    basicSalary:number;

    constructor(name:string,age:number, basicSalary:number){
        this.name=name;
        this.age=age;
        this.basicSalary=basicSalary;
    }

    display(): void{
        console.log(this.name+","+this.age+","+this.basicSalary)
    }
}

var emp1=new Employee("Ram",40,5000.00);
emp1.display();