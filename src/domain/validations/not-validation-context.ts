import { ValidationStrategy } from "./validation-strategy";

export class NotValidationStrategy<T> implements ValidationStrategy<T> {
  private strategy: ValidationStrategy<T>;

  constructor(strategy: ValidationStrategy<T>) {
    this.strategy = strategy;
  }

  validate(candidate: T): boolean {
    return !this.strategy.validate(candidate);
  }
}