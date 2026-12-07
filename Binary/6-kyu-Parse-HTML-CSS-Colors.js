/**
 * Parse HTML/CSS Colors
 * https://www.codewars.com/kata/58b57ae2724e3c63df000006/train/javascript
 *
 */

const parseHTMLColor = color => {
  let hexStr = PRESET_COLORS[color.toLowerCase()] || color

  if (hexStr.length === 4) {
    hexStr = hexStr.replace(/[0-9a-f]/gi, '$&$&')
  }

  const n = parseInt(hexStr.slice(1), 16)

  return {
    r: (n >> 16) & 255,
    g: (n >> 8) & 255,
    b: n & 255,
  }
}
