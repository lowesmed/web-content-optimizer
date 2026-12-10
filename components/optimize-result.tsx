import Image from 'next/image'
import { downloadAll } from '@/lib/download-all'

export type Result =
  { type: 'error'; message: string } | { type: 'single'; url: string } | { type: 'variants'; urls: string[] }

type Props = { result: Result | null }

export default function OptimizeResult({ result }: Props) {
  if (!result) return null

  if (result.type === 'single')
    return (
      <div className="flex flex-col gap-6">
        <Image src={result.url} width={1200} height={1200} alt="Result of compressed image" />
        <div className="flex justify-left">
          <a
            href={result.url}
            download="compressed.jpg"
            className="p-3 bg-orange-400 text-white font-bold rounded-full cursor-pointer"
          >
            Download
          </a>
        </div>
      </div>
    )

  if (result.type === 'variants')
    return (
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {result.urls?.map((url, index) => (
            <div key={url} className="flex flex-col gap-2">
              <Image src={url} width={1200} height={1200} alt={`Compressed variant ${index + 1}`} />
            </div>
          ))}
        </div>
        <div className="flex justify-left">
          <button
            type="button"
            onClick={() => downloadAll(result.urls)}
            className="p-3 bg-orange-400 text-white font-bold rounded-full cursor-pointer"
          >
            Download all
          </button>
        </div>
      </div>
    )

  if (result.type === 'error')
    return (
      <div>
        <p role="alert" className="text-orange-700">
          {result.message}
        </p>
      </div>
    )
}
