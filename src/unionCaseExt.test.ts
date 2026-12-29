import { describe, expect, test } from "@jest/globals"

import { UnionCase, UnionCaseExt } from "./index"

describe("UnionCaseExt.is", () => {
  test("narrows an unknown input to a union case", () => {
    const input: unknown = UnionCase.create("Circle", { radius: 10 })
    const circle: UnionCase<"Circle", { radius: number }> | undefined =
      UnionCaseExt.is<"Circle", { radius: number }>(input) ? input : undefined
    expect(circle).toBe(input)
  })

  test("accepts a case without a payload in either key order", () => {
    const dot = UnionCase.create("Dot")
    const { case: name, ...payload } = dot
    expect(UnionCaseExt.is(dot)).toBe(true)
    expect(UnionCaseExt.is({ ...payload, case: name })).toBe(true)
  })

  test.each([null, undefined, 0, false, "Dot"])("rejects %p", input => {
    expect(UnionCaseExt.is(input)).toBe(false)
  })

  test("requires both keys to be own properties", () => {
    const dot = UnionCase.create("Dot")
    expect(UnionCaseExt.is({ case: "Dot" })).toBe(false)
    expect(UnionCaseExt.is({ case: "Dot", other: undefined })).toBe(false)
    expect(UnionCaseExt.is(Object.create(dot))).toBe(false)
  })

  test("rejects extra keys, including symbols and non-enumerable properties", () => {
    const dot = UnionCase.create("Dot")
    expect(UnionCaseExt.is({ ...dot, extra: true })).toBe(false)
    expect(UnionCaseExt.is({ ...dot, [Symbol()]: true })).toBe(false)
    expect(UnionCaseExt.is(Object.defineProperty(dot, "hidden", { value: true }))).toBe(false)
  })
})
