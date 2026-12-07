/**
 * Simple CSS selector comparison
 * https://www.codewars.com/kata/5379fdfad08fab63c6000a63/train/javascript
 *
 */

const compare = (a, b) => {
  const resA = sum(a)
  const resB = sum(b)

  for (let i = 0; i < resA.length; i++) {
    if (resA[i] > resB[i]) return a
    if (resA[i] < resB[i]) return b
  }

  return b
}

function sum(str) {
  const arr = str.match(/([.#])?\w+/g) || []

  return arr.reduce(
    (acc, val) => {
      if (val[0] === '#') acc[0]++
      else if (val[0] === '.') acc[1]++
      else acc[2]++

      return acc
    },
    [0, 0, 0],
  )
}
