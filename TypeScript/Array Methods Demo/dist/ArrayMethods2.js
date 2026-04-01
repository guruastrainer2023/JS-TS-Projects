"use strict";
exports.__esModule = true;
var numbers = [100, 200, 300, 400, 500];
var isBig = function (element, index, array) {
    if (element > 300)
        return true;
    return false;
};
var passedStatus = numbers.every(isBig);
console.log(passedStatus);
