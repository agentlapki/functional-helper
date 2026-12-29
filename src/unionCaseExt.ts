import UnionCase from "./union"

export namespace UnionCaseExt {
  const caseKeys = Reflect.ownKeys(UnionCase.create(undefined))

  /** Checks the exact own keys of a union case without validating the name or payload types. */
  export function is<Name, Value>(value: unknown): value is UnionCase<Name, Value> {
    if (typeof value !== "object" || value === null) return false

    const keys = Reflect.ownKeys(value)
    return keys.length === caseKeys.length && caseKeys.every(key => keys.indexOf(key) !== -1)
  }
}

export default UnionCaseExt
