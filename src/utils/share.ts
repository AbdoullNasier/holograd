export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    textarea.remove()
    return copied
  }
}

export async function nativeShare(url: string): Promise<boolean> {
  if (!navigator.share) return false
  try {
    await navigator.share({
      title: 'My HoloGrad Celebration',
      text: 'I just created my HoloGrad graduation experience! ✨',
      url,
    })
    return true
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return false
    throw error
  }
}

export function socialUrl(platform: 'whatsapp' | 'facebook', url: string): string {
  const text = `I just created my HoloGrad graduation experience! ✨ Create yours here: ${url}`
  if (platform === 'whatsapp') return `https://wa.me/?text=${encodeURIComponent(text)}`
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
}
