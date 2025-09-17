//Nathan Vong
//U07506458

//Step 2 - Define an array of 5 objects
let inventoryList = [
    {
        sku: "A1",
        name: "Pineapple",
        category: "groceries",
        price: 10,
        inventory: 10
    },
    {
        sku: "A2",
        name: "Banana",
        category: "groceries",
        price: 5,
        inventory: 10
    },
    {
        sku: "B1",
        name: "Headphones",
        category: "electronics",
        price: 100,
        inventory: 10
    },
    {
        sku: "C1",
        name: "Trench Coat",
        category: "apparel",
        price: 200,
        inventory: 5
    },
    {
        sku: "D1",
        name: "Sofa",
        category: "household",
        price: 1000,
        inventory: 5
    }
];

//Step 3 - Apply base discount using switch
for (let i = 0; i < inventoryList.length; i++) {
    switch (inventoryList[i].category) {
        case "electronics":
            inventoryList[i].promoPrice = inventoryList[i].price * 0.8;
            break;
        case "apparel":
            inventoryList[i].promoPrice = inventoryList[i].price * 0.85;
            break;
        case "groceries":
        case "household":
            inventoryList[i].promoPrice = inventoryList[i].price * 0.9;
            break;
        default:
            break;
    }
}

//Step 4 - Implement customerType discount as a function to be called in Step 6
function customerTypeDiscount(customerType) {   //Takes customerType as argument and returns a dloat value to multiply against price
    if (customerType == "senior") {
        return 0.93;
    } else if (customerType == "student") {
        return 0.95;
    } else {
        return 1;
    }
}

//Step 5 - Implement coupon code function to be called in Step 6
function applyCoupon(total, coupon) {   //returns number to subtract from promoPrice
    if (coupon == "SAVE10") {   //Implement >$50 check in Step 6 logic
        return total - 10;
    } else if (coupon == "FREESHIP"){
        return total - 5;
    } else {
        return total;
    }
}

//Step 6 - Simulate customer checkout
customerList = [
    {
        customerType: "regular",
        cart: [{sku: "A1", qty: 2}, {sku: "A2", qty: 3}],
        coupon: "FREESHIP"
    },
    {
        customerType: "senior",
        cart: [{sku: "B1", qty: 1}, {sku: "D1", qty: 1}],
        coupon: "SAVE10"
    },
    {
        customerType: "student",
        cart: [{sku: "A1", qty: 3}, {sku: "C1", qty: 1}],
        coupon: ""
    }
];

for (let customer of customerList) {
    let total = 0;
    for (let item of customer.cart) {
        let product = inventoryList.find(p => p.sku === item.sku);  //product is object type
        if (product.inventory >= item.qty) {    //Check stock
            let priceAfterPromo = product.promoPrice * customerTypeDiscount(customer.customerType);
            total += priceAfterPromo * item.qty;
            product.inventory -= item.qty;  //subtract qty from stock
        } else {
            console.log(`Sorry, SKU ${item.qty} is out of stock.`);
        }
    }
    if (customer.coupon) {  //check for coupon
        switch (customer.coupon) {
            case "SAVE10":
                if (total >= 50) {
                    total = applyCoupon(total, "SAVE10");
                }
                break;
            case "FREESHIP":
                total = applyCoupon(total, "FREESHIP")
                break;
            default:
                break;
        }
    }
    total *= 1.07   //7% sales tax
    console.log(`Customer Cart: ${JSON.stringify(customer.cart)}\nCustomer total: $${total.toFixed(2)} with the following coupon: ${customer.coupon}`);
}