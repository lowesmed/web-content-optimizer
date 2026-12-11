import { describe, it, expect } from 'vitest'
import { ImageUrlValidator } from '@/services/ImageUrlValidator'

describe('Image URL validator', () => {
  const validUrl = 'https://example.com/image.jpg'
  const invalidUrl = 'htp://example/image.jpg'

  it("TC1 throws an error with the message: 'Invalid image URL' if URL is invalid - (R1.1)", () => {
    expect(() => new ImageUrlValidator().validate(invalidUrl)).toThrow('Invalid image URL')
  })

  it('TC2 returns the URL if its valid - (R1.1)', () => {
    const result = new ImageUrlValidator().validate(validUrl)

    expect(result).toEqual(validUrl)
  })
})
