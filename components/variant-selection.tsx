export type CompressionMode = 'single' | 'variants'

type Props = { value: CompressionMode; onValueChange: (mode: CompressionMode) => void }

export default function VariantSelection({ value, onValueChange }: Props) {
  return (
    <fieldset className="flex gap-3">
      <legend className="font-bold">Create variants?</legend>
      <label>
        <input type="radio" name="mode" checked={value === 'single'} onChange={() => onValueChange('single')} /> Single
        image
      </label>
      <label>
        <input type="radio" name="mode" checked={value === 'variants'} onChange={() => onValueChange('variants')} />{' '}
        Variants
      </label>
    </fieldset>
  )
}
