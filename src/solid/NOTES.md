# SOLID

## SRP - Single Responsibility Principle

Applied by sepparating every part with different responsibilities to a corresponding file.

## OCP - Open/Closed Principle

Entities must be open for extension but closed for modification.
Applied by creating `PricingEngine` and `PricingRule` + implementations instead of adding business logic to the `ShoppingCart` class.

## LSP - Liskov Substitution Principle

Any subtype must be usable wherever its base type is expected, without the caller knowing or caring which one it received. This requires keeping the type's contract, not only its method signatures.
Applied in `PaymentMethod`, implemented by `GiftCard` and `CreditCard`. Both follow the same contract: `pay(amount)` never throws and returns a `PaymentResult` with a `success`, `partial` or `failed` status. The payment loop in `main.ts` works with any `PaymentMethod` and has no `GiftCard`/`CreditCard` checks.
Violation I hit first: `GiftCard` reported `success` for a partial payment while `CreditCard` reported `failed` for the same case, so callers had to know the concrete type.
