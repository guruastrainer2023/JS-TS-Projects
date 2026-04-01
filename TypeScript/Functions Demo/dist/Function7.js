"use strict";
// Function Constructor
exports.__esModule = true;
var f1 = new Function("a", "b", "console.log('Received 2 arguments'); return a+b;");
console.log(f1(10, 20));
