var Circle = /** @class */ (function () {
    function Circle(radius) {
        this.radius = radius;
    }
    Circle.prototype.computeArea = function () {
        return Circle.PI * this.radius * this.radius;
    };
    Circle.PI = 3.14;
    return Circle;
}());
var circle1 = new Circle(10);
console.log(circle1.computeArea());
console.log(Circle.PI);
