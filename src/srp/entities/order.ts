import { ShoppingCart } from "./shopping-cart";
import { Messenger } from "../services/messenger";
import { OrderStatus } from "./interfaces/order-status";
import { OrderRepository } from "../services/order-repository";

export class Order {
    private _status: OrderStatus = "open";

    constructor(
        private readonly _cart: ShoppingCart,
        private readonly _orderRepo: OrderRepository,
        private _messenger: Messenger,
    ) {}

    checkout(): void {
        if (this._cart.isEmpty()) {
            this._messenger.sendMessage("Can't checkout: The cart is empty");
            return;
        }

        this._messenger.sendMessage("Checkout completed");
        this._orderRepo.saveOrder();
        this._cart.clear();
        this._messenger.sendMessage("Cart cleared");
        this._status = "closed";
    }

    get status(): OrderStatus {
        return this._status;
    }
}
