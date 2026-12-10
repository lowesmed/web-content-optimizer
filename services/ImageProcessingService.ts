import { OptiPic } from 'optipic'
import { InvalidInputError } from '@/domain/InvalidInputError'

export class ImageProcessingService {
  /**
   * Compresses an image to at most `maxSize` KB.
   *
   * @param imageUrl - URL of the JPEG image to compress
   * @param maxSize - Maximum size of the compressed image in KB
   * @returns The compressed JPEG
   * @throws {InvalidInputError} If the image cannot be loaded from `imageUrl`
   */
  async createVariant(imageUrl: string, maxSize: number): Promise<Buffer> {
    const optiPic = new OptiPic()
    await this.load(optiPic, imageUrl)

    return optiPic.compressToBuffer({ maxSizeKB: maxSize })
  }

  /**
   * Compresses an image into several variants.
   *
   * @param imageUrl - URL of the JPEG image to compress
   * @returns The compressed JPEGs, one buffer per variant
   * @throws {InvalidInputError} If the image cannot be loaded from `imageUrl`
   */
  async createVariants(imageUrl: string): Promise<Buffer[]> {
    const optiPic = new OptiPic()
    await this.load(optiPic, imageUrl)

    return optiPic.compressVariantsToBuffers()
  }

  private async load(optiPic: OptiPic, imageUrl: string): Promise<void> {
    try {
      await optiPic.load(imageUrl)
    } catch {
      throw new InvalidInputError('Please enter a valid URL to a JPG/JPEG image.')
    }
  }
}
