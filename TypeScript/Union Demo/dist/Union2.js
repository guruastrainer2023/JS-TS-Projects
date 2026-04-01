"use strict";
exports.__esModule = true;
function display(param) {
    if (typeof param == 'string')
        console.log("Name : " + param);
    else {
        console.log("Names : ");
        for (var i = 0; i < param.length; i++) {
            console.log(param[i]);
        }
    }
}
display("John");
display(["Mark", "Jack", "John", "Ram"]);
