type ItemLegacy = {
    name: string;
    price: number;
};
type OrderStatusLegacy = "open" | "closed";

class ShoppingCartLegacy {
    private readonly _items: ItemLegacy[] = [];
    private _status: "open" | "closed" = "open";

    addItem(item: ItemLegacy) {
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

    checkout(): void {
        if (this.isEmpty()) {
            return;
        }

        this._status = "closed";
        this.message("Checkout completed");
        this.saveOrder();
        this.clear();
    }

    message(msg: string): void {
        console.log(msg);
    }

    saveOrder(): void {
        console.log("Order saved");
    }

    isEmpty(): boolean {
        return this._items.length === 0;
    }

    clear(): void {
        this._items.length = 0;
    }

    get items(): Readonly<ItemLegacy[]> {
        return this._items;
    }

    get status(): OrderStatusLegacy {
        return this._status;
    }
}

const cart = new ShoppingCartLegacy();
cart.addItem({ name: "Shoes", price: 60.0 });

console.log(cart.items);
console.log(cart.priceTotals());
