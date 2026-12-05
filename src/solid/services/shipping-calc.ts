import { Shippable } from "../domain/product/shippable";

export class ShippingCalc {
    constructor(private readonly ratePerKg: number) {}

    calculate(items: Shippable[]): number {
        let totalWeight: number = 0;
        for (const item of items) {
            totalWeight += item.weightKg;
        }

        const result = totalWeight * this.ratePerKg;
        return result;
    }
}
