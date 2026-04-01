"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
exports.__esModule = true;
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
var Manager = /** @class */ (function (_super) {
    __extends(Manager, _super);
    function Manager(id, name, basic, empCount) {
        var _this = _super.call(this, id, name, basic) || this;
        _this.employeeCount = empCount;
        return _this;
    }
    Manager.prototype.computeNetSalary = function () {
        return this.basic + (this.basic * 0.35) + (this.basic - 0.1) + (this.employeeCount * 200);
    };
    return Manager;
}(Employee));
var emp = new Employee(101, "Ram", 10000.00);
console.log(emp.computeNetSalary());
var mngr = new Manager(102, "John", 10000.00, 10);
console.log(mngr.computeNetSalary());
