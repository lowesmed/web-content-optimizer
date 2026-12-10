import { ImageProcessingService } from '@/services/ImageProcessingService'
import { InvalidInputError } from '@/domain/InvalidInputError'
import { describe, it, expect } from 'vitest'

describe('Image Processing Service tests', () => {
  const invalidUrl = 'htt:/badurl.com/image.jpg'
  const pngUrl = 'https://example.com/image.png'
  const picsumUrl = 'https://picsum.photos/2000/1500.jpg'

  it('TC1 passing a valid image URL returns a compressed image as buffer (R1.1)', async () => {
    const imageBuffer = await new ImageProcessingService().createVariant(picsumUrl, 400)
    expect(Buffer.isBuffer(imageBuffer)).toBe(true)
  })

  it('TC2 throws an error if the url is not valid (R1.1, R1.4)', async () => {
    await expect(new ImageProcessingService().createVariant(invalidUrl, 400)).rejects.toThrow(InvalidInputError)
  })

  it('TC3 throws an error if the url is not a JPG/JPEG (R1.1, R1.4)', async () => {
    await expect(new ImageProcessingService().createVariant(pngUrl, 400)).rejects.toThrow(InvalidInputError)
  })

  it('TC4 passing maximum file size of 200 KB returns a image buffer with max 200 KB filesize (R1.2)', async () => {
    const imageBuffer = await new ImageProcessingService().createVariant(picsumUrl, 200)
    expect(imageBuffer.length / 1024).toBeLessThanOrEqual(200)
  })

  it('TC5 returns three compressed image buffers (R1.5, R1.6)', async () => {
    const buffers = await new ImageProcessingService().createVariants(picsumUrl)
    expect(buffers).toHaveLength(3)
    expect(buffers.every((buffer) => Buffer.isBuffer(buffer))).toBe(true)
  })
})
