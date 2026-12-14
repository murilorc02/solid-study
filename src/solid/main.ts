import { CartItem } from "./domain/cart-item";
import { Order } from "./domain/order";
import { PaymentMethod } from "./domain/payment-method";
import { CreditCard } from "./domain/payments/credit-card";
import { GiftCard } from "./domain/payments/gift-card";
import { PricingEngine } from "./domain/pricing-engine";
import { Product } from "./domain/product";
import { DigitalProduct } from "./domain/product/digital-product";
import { Downloadable, isDownloadable } from "./domain/product/downloadable";
import { PhysicalProduct } from "./domain/product/physical-product";
import { isShippable, Shippable } from "./domain/product/shippable";
import { FlatOff } from "./domain/rules/flat-off";
import { PercentOff } from "./domain/rules/percent-off";
import { ShoppingCart } from "./domain/shopping-cart";
import { Messenger } from "./services/messenger";
import { OrderRepository } from "./services/order-repository";
import { ShippingCalc } from "./services/shipping-calc";

const cart = new ShoppingCart();
cart.addItem(new Product("Shoes", 59.99));
cart.addItem(new Product("Cap", 20.99));
cart.addItem(new Product("Shirt", 34.99));

console.log(cart.items);
console.log(`Total: ${cart.priceTotals()}`);

const flatDiscount = 5;
const percentDiscount = 35;

// ================================ OCP ================================

const engine = new PricingEngine();
engine.register(new PercentOff("CHRISTMAS26", percentDiscount, 200));
engine.register(new FlatOff("HAPPY27", flatDiscount, 20));

const postPromoPercent = engine.price(cart, "CHRISTMAS26");
const postPromoFlat = engine.price(cart, "HAPPY27");

console.log(
    `\n`,
    `Final price with ${percentDiscount}% promo: ${postPromoPercent}\n`,
    `Final price with ${flatDiscount} flat promo: ${postPromoFlat}\n`,
);

// ================================ LSP ================================

const paymentMethods: PaymentMethod[] = [];
paymentMethods.push(new GiftCard(80));
paymentMethods.push(new CreditCard(200));

let remaining = postPromoFlat;
for (const [i, method] of paymentMethods.entries()) {
    const payResult = method.pay(remaining);
    console.log(`${i + 1}:`, payResult);

    if (payResult.status === "success") break;

    if (payResult.status === "partial" && payResult.amountSpent > 0) {
        remaining -= payResult.amountSpent;
    }
}

// ================================ ISP ================================

const forShipping: (CartItem & Shippable)[] = [];
const forDownload: (CartItem & Downloadable)[] = [];
cart.addItem(new PhysicalProduct("Laptop", 1000, 1.4));
cart.addItem(new PhysicalProduct("Keyboard", 80, 0.6));
cart.addItem(new DigitalProduct("OS License", 10, "os.licensing/key=Ad301uJi"));

for (const item of cart.items) {
    if (isShippable(item)) forShipping.push(item);
    if (isDownloadable(item)) forDownload.push(item);
}

console.log(forShipping);

const shippingCalc = new ShippingCalc(2);
const shippingVal = shippingCalc.calculate(forShipping);
console.log(`Shipping value: ${shippingVal.toFixed(2)}`);

// =====================================================================

const order = new Order(cart, new OrderRepository(), new Messenger());
order.checkout();
