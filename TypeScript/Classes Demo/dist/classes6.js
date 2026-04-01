"use strict";
exports.__esModule = true;
var Employee = /** @class */ (function () {
    function Employee(id, name, basic) {
        this.id = id;
        this.name = name;
        this.basic = basic;
        this.id = id;
        this.name = name;
        this.basic = basic;
    }
    Employee.prototype.computeNetSalary = function () {
        return this.basic + (this.basic * 0.35) + (this.basic - 0.1);
    };
    return Employee;
}());
var emp = new Employee(101, "Ram", 10000.00);
console.log(emp.computeNetSalary());
