export{}
function display(param: string | string[]){
    if(typeof param =='string')
        console.log("Name : "+ param)
    else{
        console.log("Names : ")
        for(let i=0; i<param.length; i++){
            console.log(param[i]);
        }
    }

    
}

display("John");
display(["Mark", "Jack", "John", "Ram"]);