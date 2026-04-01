"use strict";
exports.__esModule = true;
var numbers = [4, 6, 8, 10, 12];
var totalFinder = function (a, b) {
    return a + b;
};
var total1 = numbers.reduce(totalFinder);
console.log(total1);
var total2 = numbers.reduceRight(totalFinder);
console.log(total2);
