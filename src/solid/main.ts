import { Order } from "./domain/order";
import { PricingEngine } from "./domain/pricing-engine";
import { Product } from "./domain/product";
import { FlatOff } from "./domain/rules/flat-off";
import { PercentOff } from "./domain/rules/percent-off";
import { ShoppingCart } from "./domain/shopping-cart";
import { Messenger } from "./services/messenger";
import { OrderRepository } from "./services/order-repository";

const cart = new ShoppingCart();
cart.addItem(new Product("Shoes", 59.99));
cart.addItem(new Product("Cap", 20.99));
cart.addItem(new Product("Shirt", 34.99));

console.log(cart.items);
console.log(cart.priceTotals());

const flatDiscount = 5;
const percentDiscount = 35;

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

const order = new Order(cart, new OrderRepository(), new Messenger());
order.checkout();
