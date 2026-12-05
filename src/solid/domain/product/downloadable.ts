import { CartItem } from "../cart-item";

export interface Downloadable {
    downloadUrl: string;
}

export function isDownloadable(
    item: CartItem,
): item is CartItem & Downloadable {
    return "downloadUrl" in item;
}
