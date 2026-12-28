/**
 * Command line parameters
 * https://www.codewars.com/kata/53689951c8a5ca91ac000566/train/javascript
 *
 */

const argsToString = args =>
  args
    .map(item => {
      if (Array.isArray(item)) {
        if (item.length === 2) {
          item[0] = `${item[0].length === 1 ? '-' : '--'}${item[0]}`
        }

        return item.join(' ')
      }

      return item
    })
    .join(' ')
