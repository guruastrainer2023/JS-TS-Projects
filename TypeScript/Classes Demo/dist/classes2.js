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
var Employee = /** @class */ (function () {
    function Employee(id, name, basic) {
        this.id = id;
        this.name = name;
        this.basic = basic;
    }
    Employee.prototype.computeAllowance = function () {
        return this.basic * 0.35;
    };
    Employee.prototype.computeTax = function () {
        return this.basic * 0.1;
    };
    Employee.prototype.computeNetSalary = function () {
        return this.basic + this.computeAllowance() - this.computeTax();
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
    // overriding
    Manager.prototype.computeAllowance = function () {
        return _super.prototype.computeAllowance.call(this) + (this.employeeCount * 200);
    };
    return Manager;
}(Employee));
var manager1 = new Manager(102, "Ram", 10000.00, 10);
console.log(manager1.computeAllowance());
console.log(manager1.computeTax());
console.log(manager1.computeNetSalary());
