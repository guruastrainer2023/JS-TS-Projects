const name="Raju"
const age=30;

//console.log("My Name is "+name + "My age is "+ age)
console.log(`My Name is ${name} and My Age is ${age}`)


let student={
    name:"Poornima",
    email:"Poornima123@gmail.com",
    sayDetails:function (){
        console.log(`The student name is ${this.name} and has an email with id ${this.email}`)
    }

}

student.sayDetails()