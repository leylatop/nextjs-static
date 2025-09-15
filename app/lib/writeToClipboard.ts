/**
 * @param{string} text
 * @param{() => void} onSuccess
*/

export async function writeToClipboard (text: string, onSuccess?: () => void) {
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
    onSuccess && onSuccess()
    return true
  } catch (error) {
    const textArea = document.createElement('textarea')
    textArea.value = text
    document.body.appendChild(textArea)
    textArea.focus()
    textArea.select()
    try {
      document.execCommand('copy')
      onSuccess && onSuccess()
      document.body.removeChild(textArea)
      return true
    } catch (error) {
      console.log('### 复制失败')
      document.body.removeChild(textArea)
    }
  }
  return false
}
