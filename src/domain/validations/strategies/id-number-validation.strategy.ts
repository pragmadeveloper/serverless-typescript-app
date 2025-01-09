import { ValidationStrategy } from "../validation-strategy"

export class IdNumberValidationStrategy implements ValidationStrategy<string> {
  validate(idNumber: string): boolean {
    return typeof idNumber !== 'undefined' && typeof idNumber === 'string'
  }
}