"use strict";
exports.__esModule = true;
var numbers = [100, 200, 300, 400, 500];
var consumer = function (element, index, array) {
    console.log(element);
};
numbers.forEach(consumer);
