"use strict";
exports.__esModule = true;
function addNumbers() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    var sum = 0;
    for (var i = 0; i < numbers.length; i++) {
        sum = sum + numbers[i];
    }
    return sum;
}
console.log(addNumbers(2, 4));
console.log(addNumbers(1, 2, 3, 4, 5));
console.log(addNumbers(100, 200, 300, 400, 550, 650, 770, 810, 920));
console.log(addNumbers());
