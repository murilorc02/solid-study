export type PaymentResult = {
    status: PaymentStatus;
    message: string;
    amountSpent?: number;
    remainingBalance?: number;
};

export type PaymentStatus = "success" | "partial" | "failed";
