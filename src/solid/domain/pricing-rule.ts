import { ShoppingCart } from "./shopping-cart";

export interface PricingRule {
    readonly code: string;
    discount(cart: ShoppingCart): number;
}
