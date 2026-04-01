class Circle{
    radius:number;

    static PI:number=3.14;
    
    constructor(radius:number){
        this.radius=radius;
    }

    computeArea():number{
        return Circle.PI*this.radius*this.radius;
    }
}

let circle1=new Circle(10);
console.log(circle1.computeArea());

console.log(Circle.PI);