/** WCAG relative luminance for opaque sRGB colors. */
export function contrastRatio(foreground: string, background: string): number {
  function luminance(hex: string) {
    const normalized = hex.trim().replace(/^#/, '')
    if (!/^[0-9a-f]{6}$/i.test(normalized)) throw new Error('Use a six-digit hex color')
    const channels = [0, 2, 4].map((offset) => {
      const channel = Number.parseInt(normalized.slice(offset, offset + 2), 16) / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    })
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
  }
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a)
  return (values[0] + 0.05) / (values[1] + 0.05)
}
