type Props = { value: string; onChange: (value: string) => void }

export default function ImageUrlInput({ value, onChange }: Props) {
  return (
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
          value={value}
          className="py-2 px-4 rounded-full border border-solid  transition-colors hover:b"
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  )
}
