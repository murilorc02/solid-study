import { CartItem } from "../cart-item";

export interface Shippable {
    weightKg: number;
}

export function isShippable(item: CartItem): item is CartItem & Shippable {
    return "weightKg" in item;
}
