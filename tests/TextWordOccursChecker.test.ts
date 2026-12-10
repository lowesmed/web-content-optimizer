import { describe, expect, it } from 'vitest'
import { TextWordOccursChecker } from '@/services/TextWordOccursChecker'

describe('TextWordOccursChecker (R2.3)', () => {
  const checker = new TextWordOccursChecker()

  it("is 'dont-occur' when the page title is missing", () => {
    expect(checker.check('Welcome to our shop', 'Pricing').status).toBe('dont-occur')
  })

  it("is 'occur' when the page title appears once, ignoring case", () => {
    expect(checker.check('Our pricing explained', 'Pricing').status).toBe('occur')
  })

  it("is 'recurs' when the page title appears more than once", () => {
    expect(checker.check('Pricing and more pricing', 'Pricing').status).toBe('recurs')
  })
})
