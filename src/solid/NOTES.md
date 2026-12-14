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

## ISP - Interface Segregation Principle

No class should be force to depend on methods it doesn't use. Prefer several small interfaces over one big one.
Applied at `PhysicalProduct` and `DigitalProduct`, that are implementations os `CartItem` distinguishable by having props and functions of either `Downloadable` or `Shippable`.
