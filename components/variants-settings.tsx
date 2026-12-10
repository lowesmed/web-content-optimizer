export default function VariantsSettings() {
  return (
    <div className="flex flex-col gap-1 bg-gray-50 p-6 border border-solid rounded-2xl">
      <h3 className="font-bold">Web optimized variants</h3>
      <p>
        This setting will create three variants of the selected image. Each variant with its own width and a max file
        size of 400 KB. Optimized for different screen sizes and fast sharing on the web.
      </p>
    </div>
  )
}
