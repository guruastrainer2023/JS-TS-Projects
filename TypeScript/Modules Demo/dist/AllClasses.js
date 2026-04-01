var AllClasses;
(function (AllClasses) {
    class Circle {
        constructor(radius) {
            this._radius = radius;
        }
        get radius() {
            console.log("Inside get..");
            return this._radius;
        }
        set radius(value) {
            console.log("Inside setter");
            this._radius = value;
        }
    }
    AllClasses.Circle = Circle;
    class Square {
        constructor(size) {
            this.size = size;
        }
        getArea() {
            return this.size * this.size;
        }
    }
    AllClasses.Square = Square;
})(AllClasses || (AllClasses = {}));
