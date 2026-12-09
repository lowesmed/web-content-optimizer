import { ImageProcessingService } from '@/services/ImageProcessingService'
import { describe, it, expect } from 'vitest'

describe('Image Processing Service tests', () => {
  const invalidUrl = 'htt:/badurl.com/image.jpg'
  const pngUrl = 'https://example.com/image.png'

  it('throws an error if the url is not valid (R1.1)', async () => {
    await expect(new ImageProcessingService().createVariant(invalidUrl, 400)).rejects.toThrow()
  })

  it('throws an error if the url is not a JPG/JPEG (R1.1)', async () => {
    await expect(new ImageProcessingService().createVariant(pngUrl, 400)).rejects.toThrow()
  })
})
