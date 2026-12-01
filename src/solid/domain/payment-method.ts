import { PaymentResult } from "./payments/payment-result";

// Always returns a result. A positive amount or declined payment is always 'status: success', not an exception
export interface PaymentMethod {
    pay(amount: number): PaymentResult;
}
