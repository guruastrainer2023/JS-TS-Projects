var prices=[89.20, 45.33, 72.0, 20.88, 40.0]

for(i=0;i<prices.length; i++){
    console.log(prices[i])
}

function printElement(element){
    console.log(element);
}

prices.forEach(printElement)

prices.forEach(
    function (e){
        console.log(e)
    }
)

// create an array with string elements
// and print all the elements