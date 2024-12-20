import { ValidationStrategy } from "./validation-strategy";

export class OrValidationContext<T> {
  private strategies: ValidationStrategy<T>[] = [];

  addStrategy(strategy: ValidationStrategy<T>): this {
    this.strategies.push(strategy);
    return this
  }

  validate(candidate: T): boolean {
    return this.strategies.some(strategy => strategy.validate(candidate));
  }
}
