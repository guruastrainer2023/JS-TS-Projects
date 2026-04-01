"use strict";
exports.__esModule = true;
var Employee = /** @class */ (function () {
    function Employee(name, age, basicSalary) {
        this.name = name;
        this.age = age;
        this.basicSalary = basicSalary;
    }
    Employee.prototype.display = function () {
        console.log(this.name + "," + this.age + "," + this.basicSalary);
    };
    return Employee;
}());
var emp1 = new Employee("Ram", 40, 5000.00);
emp1.display();
