import { CartItem } from "./interfaces/cart-item";

export class ShoppingCart {
    private readonly _items: CartItem[] = [];

    addItem(item: CartItem) {
        this._items.push(item);
    }

    removeItem(index: number): void {
        this._items.splice(index, 1);
    }

    priceTotals(): number {
        return +this.items
            .reduce((value, item) => value + item.price, 0)
            .toFixed(2);
    }

    isEmpty(): boolean {
        return this._items.length === 0;
    }

    clear(): void {
        this._items.length = 0;
    }

    get items(): Readonly<CartItem[]> {
        return this._items;
    }
}
