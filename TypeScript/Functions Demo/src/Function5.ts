//Default Parameters

function calculateDiscount(price:number, discountPercentage:number=0.5){
    var discount=price*discountPercentage;
    console.log("Discounted Price : "+ discount);
}

calculateDiscount(100.00);
calculateDiscount(100,0.3);