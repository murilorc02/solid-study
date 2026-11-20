import { CartItem } from "./interfaces/cart-item";

export class Product implements CartItem {
    public name: string;
    public price: number;

    constructor(name: string, price: number) {
        this.name = name;
        this.price = price;
    }
}
