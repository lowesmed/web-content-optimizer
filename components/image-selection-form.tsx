'use client'

import { useState } from 'react'
import ImageMaxSizeInput from '@/components/image-max-size-input'
import VariantSelection, { type CompressionMode } from '@/components/variant-selection'
import VariantsSettings from '@/components/variants-settings'
import OptimizeResult, { type Result } from './optimize-result'

export default function ImageSelectionForm() {
  const [mode, setMode] = useState<CompressionMode>('single')
  const [imageUrlInputValue, setImageUrlInputValue] = useState('')
  const [maxSize, setMaxSize] = useState('400')
  const [result, setResult] = useState<Result | null>(null)

  const endpoint = mode === 'single' ? '/api/optimize-image' : '/api/optimize-variants'
  const body =
    mode === 'single'
      ? JSON.stringify({ imageUrl: imageUrlInputValue, maxSize: Number(maxSize) })
      : JSON.stringify({ imageUrl: imageUrlInputValue })

  /**
   * Input values are sent to the API for image processing. The response is converted to a Blob URL needed for displaying the processed image.
   *
   * @param event - A submitted form event
   * @returns
   */
  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setResult(null)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: body,
      })

      if (!response.ok) {
        const data = await response.json()
        setResult({ type: 'error', message: data.error })
        return
      }

      if (mode === 'single') {
        setResult({ type: 'single', url: URL.createObjectURL(await response.blob()) })
      } else {
        const data = await response.json()
        setResult({ type: 'variants', urls: data.images.map((base64: string) => `data:image/jpeg;base64,${base64}`) })
      }
    } catch {
      setResult({ type: 'error', message: 'Could not reach the server. Check your connection and try again.' })
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h3 className="font-bold">Image URL</h3>
          <p>Enter a URL to an image. The image must be in jpg/jpeg format.</p>
          <input
            type="text"
            name="imageUrl"
            id="imageUrl"
            placeholder="https://..."
            autoComplete="off"
            value={imageUrlInputValue}
            className="py-2 px-4 rounded-full border border-solid  transition-colors hover:b"
            onChange={(event) => setImageUrlInputValue(event.target.value)}
          />
        </div>
        <VariantSelection value={mode} onValueChange={setMode} />
        {mode === 'single' && <ImageMaxSizeInput value={maxSize} onValueChange={setMaxSize} />}
        {mode === 'variants' && <VariantsSettings />}
        <button className="p-2 bg-green-600 text-white font-bold rounded-full cursor-pointer" type="submit">
          Optimize
        </button>
        <OptimizeResult result={result} />
      </div>
    </form>
  )
}
