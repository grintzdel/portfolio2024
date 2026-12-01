export const announce = (message: string) => {
  const region = document.getElementById('live-region')
  if (!region) return
  region.textContent = ''
  requestAnimationFrame(() => {
    region.textContent = message
  })
}

export const copyEmail = async (email: string, confirmation: string) => {
  try {
    await navigator.clipboard.writeText(email)
    announce(confirmation)
    return true
  } catch {
    window.location.href = `mailto:${email}`
    return false
  }
}
