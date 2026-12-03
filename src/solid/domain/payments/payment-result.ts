export type PaymentResult =
    | {
          status: "success" | "partial";
          message: string;
          amountSpent: number;
          remainingBalance: number;
      }
    | {
          status: "failed";
          message: string;
      };

export type PaymentStatus = PaymentResult["status"];
