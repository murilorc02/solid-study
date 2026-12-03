import { PaymentMethod } from "../payment-method";
import { PaymentResult } from "./payment-result";
import { processPurchase } from "./process-purchase";

export class CreditCard implements PaymentMethod {
    constructor(private limit: number) {}

    pay(amount: number): PaymentResult {
        const result = processPurchase(this.limit, amount);
        if (result.status === "success" || result.status === "partial")
            this.limit -= result.amountSpent;
        return result;
    }
}
