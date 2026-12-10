import { describe, it, expect, vi } from 'vitest'
import { ImageController } from '@/controllers/ImageController'
import { ImageUrlValidator } from '@/services/ImageUrlValidator'
import { ImageProcessingService } from '@/services/ImageProcessingService'

vi.mock(import('@/services/ImageUrlValidator'))
vi.mock(import('@/services/ImageProcessingService'))

const API_ROUTE = 'http://localhost/api/optimize-image'

function makeRequest(body: unknown) {
  return new Request(API_ROUTE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('Image Controller tests', () => {
  const testURL = 'https://example.com/image.jpg'
  const fakeImageUrlValidator = new ImageUrlValidator()
  const fakeImageProcessingService = new ImageProcessingService()

  it('Can do something', async () => {
    const req = makeRequest({
      imageUrl: testURL,
      maxSize: 200,
    })

    const imageController = new ImageController(fakeImageUrlValidator, fakeImageProcessingService)

    await imageController.handleSingle(req)

    expect(fakeImageUrlValidator.validate).toHaveBeenCalled()
  })
})
