class Customer{
    _id:number;
    _name:string;

    constructor(id:number,name:string) {
       this._id=id;
       this._name=name;
       
    }

    display():void{
        console.log("ID : "+ this._id);
        console.log("NAME : "+ this._name);
    }
    
}

let cust1=new Customer(101,"Ram");

cust1.display();
