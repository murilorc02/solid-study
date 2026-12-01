# SOLID

## SRP - Single Responsibility Principle

Applied by sepparating every part with different responsibilities to a corresponding file.

## OCP - Open/Closed Principle

Entities must be open for extension but closed for modification.
Applied by creating PricingEngine and PricingRule + implementations instead of adding business logic to the ShoppingCart class.

## LSP - Liskov Substitution Principle

Anywhere a type is used, we should be able to swap in any of its subtypes without breaking anything.