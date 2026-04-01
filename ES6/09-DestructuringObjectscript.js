var person={
    "name":"Karthik",
    "age": "25",
    "salary": 5000,
    "printName":function(){
        console.log("The name of the Person is "+ this.name);
    },
    "printAge":function(){
        console.log("The Age of the Person is "+ this.age);
    },
    "printSalary":function(){
        console.log("The Salary of the Person is "+ this.salary);
    }

}

let {name:n,age:a,salary:s, printName:pn}=person;
console.log(n)
console.log(a)
console.log(s)
pn=pn.bind(person);
pn();
