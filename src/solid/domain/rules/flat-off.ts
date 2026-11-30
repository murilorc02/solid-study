import { PricingRule } from "../pricing-rule";
import { ShoppingCart } from "../shopping-cart";

export class FlatOff implements PricingRule {
    constructor(
        readonly code: string,
        private readonly amount: number,
        private readonly minOrder: number,
    ) {}

    discount(cart: ShoppingCart): number {
        return cart.priceTotals() >= this.minOrder ? this.amount : 0;
    }
}
