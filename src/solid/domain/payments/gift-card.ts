import { PaymentMethod } from "../payment-method";
import { PaymentResult, PaymentStatus } from "./payment-result";

export class GiftCard implements PaymentMethod {
    constructor(private balance: number) {}

    pay(amount: number): PaymentResult {
        let status: PaymentStatus = "failed";

        if (this.balance == 0)
            return {
                status: "failed",
                message: "Payment failed: No balance available",
            };

        if (this.balance >= amount) {
            status = "success";
        }

        if (this.balance < amount) {
            amount = this.balance;
            status = "partial";
        }

        this.balance -= amount;

        return {
            status: status,
            message: "Payment completed",
            amountSpent: amount,
            remainingBalance: this.balance,
        };
    }
}
