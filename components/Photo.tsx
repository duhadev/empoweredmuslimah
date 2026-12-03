import Image from 'next/image'

import type { Media } from '@/payload-types'

import { PhotoIcon } from './Icons'

/**
 * A CMS photo filling its (positioned) parent, or the neutral grey
 * "Photo" placeholder until the client uploads one.
 */
export function Photo({
  media,
  sizes,
  label,
  className = '',
  phClassName = 'emma-collage__ph',
  priority,
  icon = true,
  style,
  attrs,
}: {
  media: Media | null
  sizes: string
  /** Accessible name for the placeholder, e.g. "Photo of Leena coming soon". */
  label: string
  className?: string
  phClassName?: string
  priority?: boolean
  icon?: boolean
  style?: React.CSSProperties
  /** Extra attributes for the wrapper, e.g. motion hooks (`data-em-media`). */
  attrs?: Record<`data-${string}`, string>
}) {
  if (media?.url) {
    return (
      <div className={className} style={style} {...attrs}>
        <Image src={media.url} alt={media.alt} fill sizes={sizes} priority={priority} />
      </div>
    )
  }
  return (
    <div className={`${className} ${phClassName}`} style={style} role="img" aria-label={label} {...attrs}>
      {icon && <PhotoIcon />}
      <span aria-hidden="true">Photo</span>
    </div>
  )
}
