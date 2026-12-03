import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

/** Replace text tokens like "[EIN]" inside Lexical text nodes. */
function replaceTokens(node: unknown, tokens: Record<string, string>): unknown {
  if (Array.isArray(node)) return node.map((n) => replaceTokens(n, tokens))
  if (!node || typeof node !== 'object') return node
  const out: Record<string, unknown> = { ...(node as Record<string, unknown>) }
  if (out.type === 'text' && typeof out.text === 'string') {
    let text = out.text
    for (const [token, value] of Object.entries(tokens)) text = text.split(token).join(value)
    out.text = text
  }
  if (out.children) out.children = replaceTokens(out.children, tokens)
  if (out.root) out.root = replaceTokens(out.root, tokens)
  return out
}

export function RichText({
  data,
  tokens,
  className,
}: {
  data: SerializedEditorState | null | undefined
  tokens?: Record<string, string>
  className?: string
}) {
  if (!data) return null
  const resolved = tokens ? (replaceTokens(data, tokens) as SerializedEditorState) : data
  return <LexicalRichText data={resolved} className={className} disableContainer={!className} />
}
