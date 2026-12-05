import { CartItem } from "../cart-item";
import { Downloadable } from "./downloadable";

export class DigitalProduct implements CartItem, Downloadable {
    constructor(
        public name: string,
        public price: number,
        public downloadUrl: string,
    ) {}
}
