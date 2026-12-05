import { CartItem } from "../cart-item";
import { Shippable } from "./shippable";

export class PhysicalProduct implements CartItem, Shippable {
    constructor(
        public name: string,
        public price: number,
        public weightKg: number,
    ) {}
}
