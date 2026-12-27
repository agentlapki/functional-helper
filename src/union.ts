/**
 * Used `interface` because this problem:
 *
 * [ Type alias circularly references itself #14174 ](https://github.com/microsoft/TypeScript/issues/14174)
 *
 * ```ts
 * export type TUnionCase<Name, Value> = {
 *   case: Name
 *   value: Value
 * }
 *
 * export interface IUnionCase<Name, Value> {
 *   case: Name
 *   value: Value
 * }
 *
 * type List<T> =
 *   | TUnionCase<"Cons", List<T>> // Error: Type alias 'List' circularly references itself. ts(2456)
 *   // | IUnionCase<"Cons", List<T>> // Ok
 * ```
*/
export interface UnionCase<Name, Value = undefined> {
  case: Name
  value: Value
}

export module UnionCase {
  export function create<Name>(name: Name): UnionCase<Name>
  export function create<Name, Value>(name: Name, value: Value): UnionCase<Name, Value>
  export function create<Name, Value>(name: Name, value?: Value): UnionCase<Name, Value | undefined> {
    return { case: name, value }
  }
}

export default UnionCase
