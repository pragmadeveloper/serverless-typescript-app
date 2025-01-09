import { ValidationStrategy } from "../validation-strategy"

export class IdTypeValidationStrategy implements ValidationStrategy<string> {
  validate(idType: string): boolean {
    return typeof idType !== 'undefined' && typeof idType === 'string'
  }
}