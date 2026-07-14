let customerName = "John Doe";
let productCategory = "Electronics";
let productPrice=750;
let quantity=2;
let couponCode="DISCOUNT10";
let paymentMethod="Credit Card";

let totalAmount = productPrice * quantity;
console.log("Total Amount: $" + totalAmount);

let couponDiscount = 0;
if (couponCode === "DISCOUNT10") {
    couponDiscount = totalAmount * 0.10;
}

let categoryDiscount = 0;

if (productCategory === "Electronics") {
    categoryDiscount = totalAmount * 0.10;
}

let paymentDiscount = 0;

if (paymentMethod === "Credit Card") {
    paymentDiscount = totalAmount * 0.05;
}

let finalPrice = totalAmount - couponDiscount - categoryDiscount - paymentDiscount;

if (finalPrice < 0) {
    finalPrice = 0;
}

let vat = finalPrice * 0.14;

let finalBill = finalPrice + vat;

console.log("Customer Name: " + customerName);

console.log("Product Category: " + productCategory);

console.log("Product Price: $" + productPrice);

console.log("Quantity: " + quantity);

console.log("Subtotal: $" + totalAmount);

console.log("Coupon Discount: $" + couponDiscount);

console.log("Category Discount: $" + categoryDiscount);

console.log("Payment Discount: $" + paymentDiscount);

console.log("VAT: $" + vat);

console.log("Final Price: $" + finalBill);