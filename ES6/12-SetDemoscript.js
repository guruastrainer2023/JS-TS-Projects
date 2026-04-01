let cities=new Set();

cities.add('Delhi');
cities.add('Mumbai');
cities.add('Hyderabad').add("Kolkata");

console.log(cities)
cities.add('Mumbai');
console.log(cities)

console.log(cities.size)

cities.delete("Mumbai");
console.log(cities.delete("Delhi"))
console.log(cities.delete("Agra"))
console.log(cities)

//cities.clear();
//console.log(cities)

console.log(cities.has("Kolkata"))
console.log(cities.has("Agra"))

cities.forEach(
    (c)=> console.log(c)

)

var entries=cities.entries();

console.log(entries.next())
console.log(entries.next())
console.log(entries.next())

//---------------------------------------------------------------------
console.log("---------------------------------------------------------------")

let numbers=[12, 16, 17, 21, 24, 12, 70, 17];
let uniqueNumbers=new Set(numbers);
console.log(uniqueNumbers)