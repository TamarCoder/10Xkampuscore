// delivery.js - calculates the delivery fee for an order and prints it in one sentence
// Rules: free for members or for orders of 50 GEL and more, otherwise 3 GEL + 0.5 GEL per km

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const feePerKm = 0.5;
const fee = baseFee + feePerKm * distanceKm;

// decision
const freeDeliveryFrom = 50;
let message;

if (isMember || orderTotal >= freeDeliveryFrom) {
    message = "delivery is free";
} else {
    message = `delivery costs ${fee} GEL`;
}

// result
console.log(`Your order is ${orderTotal} GEL, the distance is ${distanceKm} km: ${message}.`);
