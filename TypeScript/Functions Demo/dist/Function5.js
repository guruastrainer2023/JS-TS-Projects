//Default Parameters
function calculateDiscount(price, discountPercentage) {
    if (discountPercentage === void 0) { discountPercentage = 0.5; }
    var discount = price * discountPercentage;
    console.log("Discounted Price : " + discount);
}
calculateDiscount(100.00);
calculateDiscount(100, 0.3);
