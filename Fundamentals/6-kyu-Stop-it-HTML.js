/**
 * Stop it, HTML!
 * https://www.codewars.com/kata/5a561ce6145c468f8b00005d/train/javascript
 *
 */

function loadMyTemplateLanguage() {
  const tags = ['html', 'head', 'title', 'body', 'script', 'link', 'div', 'span', 'img', 'br', 'hr']
  const selfClosingTags = new Set(['link', 'img', 'br', 'hr'])

  const createElement =
    tag =>
    (attributes = {}, content = []) => {
      const attrs = Object.entries(attributes)
        .map(([key, value]) => ` ${key}="${value}"`)
        .join('')

      return selfClosingTags.has(tag)
        ? `<${tag}${attrs} />`
        : `<${tag}${attrs}>${content.join('')}</${tag}>`
    }

  Object.assign(globalThis, Object.fromEntries(tags.map(tag => [tag, createElement(tag)])))
}
