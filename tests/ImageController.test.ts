import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ImageController } from '@/controllers/ImageController'
import { ImageUrlValidator } from '@/services/ImageUrlValidator'
import { ImageProcessingService } from '@/services/ImageProcessingService'
import { InvalidInputError } from '@/domain/InvalidInputError'

vi.mock(import('@/services/ImageUrlValidator'))
vi.mock(import('@/services/ImageProcessingService'))

const API_ROUTE = 'http://localhost/api/optimize-image'
const TEST_URL = 'https://example.com/image.jpg'

function makeRequest(body: unknown) {
  return new Request(API_ROUTE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('Image Controller tests', () => {
  const fakeImageUrlValidator = new ImageUrlValidator()
  const fakeImageProcessingService = new ImageProcessingService()
  const imageController = new ImageController(fakeImageUrlValidator, fakeImageProcessingService)

  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(fakeImageUrlValidator.validate).mockImplementation((url) => url)
  })

  it('TC1 returns a jpeg and passes URL and max size to the service (R1.1, R1.2, R1.3)', async () => {
    vi.mocked(fakeImageProcessingService.createVariant).mockResolvedValue(Buffer.from('jpeg'))

    const response = await imageController.handleSingle(makeRequest({ imageUrl: TEST_URL, maxSize: 200 }))

    expect(response.status).toBe(200)
    expect(response.headers.get('Content-Type')).toBe('image/jpeg')
    expect(fakeImageProcessingService.createVariant).toHaveBeenCalledWith(TEST_URL, 200)
  })

  it('TC2 returns 400 with the message when the image cannot be loaded (R1.4)', async () => {
    vi.mocked(fakeImageProcessingService.createVariant).mockRejectedValue(
      new InvalidInputError('Please enter a valid URL to a JPG/JPEG image.')
    )

    const response = await imageController.handleSingle(makeRequest({ imageUrl: TEST_URL, maxSize: 200 }))

    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({ error: 'Please enter a valid URL to a JPG/JPEG image.' })
  })

  it('TC3 returns 400 when maxSize is not a number (R1.2, R1.4)', async () => {
    const response = await imageController.handleSingle(makeRequest({ imageUrl: TEST_URL, maxSize: '200' }))

    expect(response.status).toBe(400)
    expect(fakeImageProcessingService.createVariant).not.toHaveBeenCalled()
  })

  it('TC4 returns three image variants as base64 strings (R1.5, R1.6)', async () => {
    const buffers = [Buffer.from('a'), Buffer.from('b'), Buffer.from('c')]
    vi.mocked(fakeImageProcessingService.createVariants).mockResolvedValue(buffers)

    const response = await imageController.handleVariants(makeRequest({ imageUrl: TEST_URL }))

    expect(await response.json()).toEqual({ images: buffers.map((b) => b.toString('base64')) })
  })
})
