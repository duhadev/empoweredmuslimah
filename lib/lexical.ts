/** Plain text of a Lexical document's first paragraph. */
export function firstParagraphText(data: unknown): string {
  const root = (data as { root?: { children?: unknown[] } } | null)?.root
  const first = root?.children?.[0]
  const collect = (node: unknown): string => {
    if (!node || typeof node !== 'object') return ''
    const n = node as { text?: string; children?: unknown[] }
    return (n.text ?? '') + (n.children ?? []).map(collect).join('')
  }
  return collect(first).trim()
}

/** First sentence of a string. */
export function firstSentence(text: string): string {
  const m = text.match(/^(.+?[.?!])(\s|$)/s)
  return m ? m[1] : text
}
