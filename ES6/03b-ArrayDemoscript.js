var namesArray=['Mark', 'Edwin', 'John', 'Raju', 'Devika'];
console.log(namesArray)

function convert(s){
    return s.toUpperCase();
}

var upperArray=namesArray.map(convert);

console.log(upperArray)

let prices=[2,4,6,8];
// square of each element in above array