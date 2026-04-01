export class Employee{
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
