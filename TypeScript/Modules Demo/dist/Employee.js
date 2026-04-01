"use strict";
exports.__esModule = true;
exports.Employee = void 0;
var Employee = /** @class */ (function () {
    function Employee(id, name, basic) {
        this.id = id;
        this.name = name;
        this.basic = basic;
    }
    Employee.prototype.computeNetSalary = function () {
        return this.basic + (this.basic * 0.35) + (this.basic - 0.1);
    };
    return Employee;
}());
exports.Employee = Employee;
