var customer = {
    firstName: "Shruthi",
    lastName: "Menon",
    sayHello: function () {
        return this.firstName + " " + this.lastName + " is a Customer";
    }
};
console.log(customer.sayHello());
var employee = {
    firstName: "Manoj",
    lastName: "Agarwal",
    sayHello: function () {
        return this.firstName + " " + this.lastName + " is an Employee";
    }
};
console.log(employee.sayHello());
