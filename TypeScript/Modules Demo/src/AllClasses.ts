namespace AllClasses {
    export class Circle {
        _radius: number;

        constructor(radius: number) {
            this._radius = radius;
        }

        get radius() {
            console.log("Inside get..")
            return this._radius;
        }

        set radius(value: number) {
            console.log("Inside setter")
            this._radius = value;
        }
    }
    export class Square {
        private size:number;
        constructor(size:number){
            this.size=size;
        }
        public getArea():number{
            return this.size*this.size
        }
    }
}
