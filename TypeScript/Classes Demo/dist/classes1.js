var Customer = /** @class */ (function () {
    function Customer(id, name) {
        this._id = id;
        this._name = name;
    }
    Customer.prototype.display = function () {
        console.log("ID : " + this._id);
        console.log("NAME : " + this._name);
    };
    return Customer;
}());
var cust1 = new Customer(101, "Ram");
cust1.display();
