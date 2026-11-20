import { Order } from "./entities/order";
import { Product } from "./entities/product";
import { ShoppingCart } from "./entities/shopping-cart";
import { Messenger } from "./services/messenger";
import { OrderRepository } from "./services/order-repository";

const cart = new ShoppingCart();
cart.addItem(new Product("Shoes", 60.99));
cart.addItem(new Product("Cap", 20.99));
cart.addItem(new Product("Shirt", 34.99));

console.log(cart.items);
console.log(cart.priceTotals());

const order = new Order(cart, new OrderRepository(), new Messenger());
order.checkout();
