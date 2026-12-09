import { InvalidInputError } from '@/domain/InvalidInputError'

export class ImageUrlValidator {
  /**
   * Make sure the input string is a valid url.
   *
   * @param urlToValidate - String to validate
   * @returns - A valid url as a string
   */
  validate(urlToValidate: string): string {
    try {
      const url = new URL(urlToValidate)
      if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error()

      return url.toString()
    } catch {
      throw new InvalidInputError('Invalid image URL')
    }
  }
}
