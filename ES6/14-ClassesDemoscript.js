//ES5

function Employee(n, a, b) {
    this.name = n;
    this.age = a;
    this.basic = b;


    this.computeAllowance = () => {
        return this.basic * 0.35;
    }

    this.computeTotal = () => {
        return this.basic + this.computeAllowance();
    }
}

e1=new Employee("Raju", 25, 5000);
console.log(e1.computeAllowance())
console.log(e1.computeTotal())
//----------------------------------------------------------





//ES6
class Employee2 {
    constructor(n, a, b) {
        this.name = n;
        this.age = a;
        this.basic = b;
    }

    computeAllowance() {
        return this.basic * 0.35;
    }

    computeTotal() {
        return this.basic + this.computeAllowance();
    }
}

let e3 = new Employee2("Raju", 25, 5000.00)
console.log(e3)
console.log(e3.computeAllowance());
console.log(e3.computeTotal());