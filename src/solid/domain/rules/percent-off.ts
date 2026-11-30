import { PricingRule } from "../pricing-rule";
import { ShoppingCart } from "../shopping-cart";

export class PercentOff implements PricingRule {
    constructor(
        readonly code: string,
        private readonly pct: number,
        private readonly cap: number,
    ) {}

    discount(cart: ShoppingCart): number {
        const base = cart.priceTotals();
        return Math.min(this.cap, (base * this.pct) / 100);
    }
}
