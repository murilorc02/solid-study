import { PaymentMethod } from "../payment-method";
import { PaymentResult, PaymentStatus } from "./payment-result";

export class CreditCard implements PaymentMethod {
    constructor(private limit: number) {}

    pay(amount: number): PaymentResult {
        let status: PaymentStatus = "failed";

        if (this.limit == 0) {
            return {
                status: "failed",
                message: "Payment failed: No balance available",
            };
        }

        if (this.limit >= amount) {
            status = "success";
        }

        if (this.limit < amount) {
            amount = this.limit;
            status = "partial";
        }

        this.limit -= amount;

        return {
            status: status,
            message: "Payment successful",
            amountSpent: amount,
            remainingBalance: this.limit,
        };
    }
}
