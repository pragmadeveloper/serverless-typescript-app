import { ValidationStrategy } from "../validation-strategy"

export class UserIdValidationStrategy implements ValidationStrategy<string> {
  validate(userId: string): boolean {
    return typeof userId !== 'undefined'
  }
}