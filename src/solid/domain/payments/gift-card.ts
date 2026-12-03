import { PaymentMethod } from "../payment-method";
import { PaymentResult } from "./payment-result";
import { processPurchase } from "./process-purchase";

export class GiftCard implements PaymentMethod {
    constructor(private balance: number) {}

    pay(amount: number): PaymentResult {
        const result = processPurchase(this.balance, amount);
        if (result.status === "success" || result.status === "partial")
            this.balance -= result.amountSpent;
        return result;
    }
}
