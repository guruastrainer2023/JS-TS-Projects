var mytuple=[101,"John", 5000.00, true];

console.log(mytuple[0])
console.log(mytuple[1])
console.log(mytuple[2])
console.log(mytuple[3])


mytuple.push(1000);
console.log(mytuple.length)
console.log(mytuple)

var lastelement=mytuple.pop();
console.log(lastelement)
console.log(mytuple)

//Destructuring
var othertuple=[100,'Sree Devi']
var [p_id,p_name]=othertuple;

console.log(p_id)
console.log(p_name)
