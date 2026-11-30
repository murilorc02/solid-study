import { PricingRule } from "./pricing-rule";
import { ShoppingCart } from "./shopping-cart";

export class PricingEngine {
    private readonly rules = new Map<string, PricingRule>();

    register(rule: PricingRule): this {
        this.rules.set(rule.code, rule);
        return this;
    }

    price(cart: ShoppingCart, code?: string): number {
        const base = cart.priceTotals();
        if (!code) return base;
        const rule = this.rules.get(code);
        if (!rule) throw new Error(`Unknown promo: ${code}`);
        return Math.max(0, base - rule.discount(cart));
    }
}
