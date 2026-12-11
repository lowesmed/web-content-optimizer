import { describe, expect, it } from 'vitest'
import { TextLengthChecker } from '@/services/TextLengthChecker'
import type { TextKind } from '@/domain/TextKindCatalog'

describe('TextLengthChecker (R2.1, R2.2, R2.3)', () => {
  const kind = { minCharacters: 30, maxCharacters: 80 } as TextKind
  const checker = new TextLengthChecker(kind)

  it("TC1 is 'too short' just below the minimum", () => {
    expect(checker.check('a'.repeat(29)).status).toBe('⚠️ too-short')
  })

  it("TC2 is 'ok' from the minimum to the maximum", () => {
    expect(checker.check('a'.repeat(30)).status).toBe('👍 ok')
    expect(checker.check('a'.repeat(80)).status).toBe('👍 ok')
  })

  it("TC3 is 'too long' just above the maximum", () => {
    expect(checker.check('a'.repeat(81)).status).toBe('⚠️ too-long')
  })
})
