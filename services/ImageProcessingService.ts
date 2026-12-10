import { OptiPic } from 'optipic'
import { InvalidInputError } from '@/domain/InvalidInputError'

export class ImageProcessingService {
  /**
   * Use OptiPic module to create a compressed image.
   *
   * @param imageUrl - Url to image
   * @param maxSize - Max size of compressed image in KB
   * @returns Image buffer
   */
  async createVariant(imageUrl: string, maxSize: number): Promise<Buffer> {
    const optiPic = new OptiPic()
    await this.load(optiPic, imageUrl)

    return optiPic.compressToBuffer({ maxSizeKB: maxSize })
  }

  /**
   * Use OptiPic module to create multiple compressed images.
   *
   * @param imageUrl - Url to image
   * @returns An array of image buffer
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
      throw new InvalidInputError(`Please enter a valid URL to a JPG/JPEG image.`)
    }
  }
}
