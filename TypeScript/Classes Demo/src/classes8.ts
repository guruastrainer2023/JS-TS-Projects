export{}

class Circle{
    _radius:number;

    constructor(radius:number){
        this._radius=radius;
    }

    get radius() {
        console.log("Inside get..")
        return this._radius;
    }

    set radius(value:number) {
        console.log("Inside setter")
        this._radius=value;
    }
}

let circle=new Circle(5);

console.log(circle.radius)
circle.radius=10;