"use strict";
exports.__esModule = true;
var numbers = [6, 4, 10, 8, 20, 14, 12, 16, 18];
var comparator = function (a, b) { return a - b; };
numbers.sort(comparator);
console.log(numbers);
