/**
 * Downloads each image URL as a separate file by triggering the browser's download behavior. Browser-only since `document`.
 *
 * @param urls - Image URLs (data URLs or object URLs)
 */
export function downloadAll(urls: string[]) {
  urls.forEach((url, index) => {
    const a = document.createElement('a')
    a.href = url
    a.download = `compressed-variant-${index + 1}.jpg`
    a.click()
  })
}
