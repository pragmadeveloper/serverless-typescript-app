export interface ValidationStrategy<T> {
  validate(candidate: T): boolean
}