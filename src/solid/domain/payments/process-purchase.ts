import { PaymentResult, PaymentStatus } from "./payment-result";

export function processPurchase(
    balance: number,
    amount: number,
): PaymentResult {
    let status: PaymentStatus = "failed";

    if (balance == 0 || amount < 0)
        return {
            status: "failed",
            message: `Payment failed: ${balance == 0 ? "No balance available" : "Invalid amount"}`,
        };

    if (balance >= amount) {
        status = "success";
    }

    if (balance < amount) {
        amount = balance;
        status = "partial";
    }

    balance -= amount;

    return {
        status: status,
        message: "Payment completed",
        amountSpent: amount,
        remainingBalance: balance,
    };
}
