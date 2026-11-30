/**
 * One-time content migration: copies the copy and images that used to be
 * hardcoded in the components into Payload. Safe to re-run — media is matched
 * by filename and the globals are overwritten with the original copy.
 *
 *   npm run seed
 */
import path from 'path'
import { getPayload, type Payload } from 'payload'

import config from '../payload.config'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const imagesDir = path.resolve(dirname, '../public/assets/images')

function richText(...paragraphs: string[]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        textStyle: '',
        children: [{ type: 'text', text, format: 0, style: '', mode: 'normal', detail: 0, version: 1 }],
      })),
    },
  }
}

async function upsertMedia(payload: Payload, filename: string, alt: string): Promise<number> {
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs[0]) return existing.docs[0].id
  const doc = await payload.create({
    collection: 'media',
    data: { alt },
    filePath: path.join(imagesDir, filename),
  })
  return doc.id
}

async function main(payload: Payload) {
  const banner = await upsertMedia(payload, 'Banner.webp', 'Flowers')
  const retreats = await upsertMedia(payload, 'Retreats.webp', 'A nice mindful garden')
  const seminars = await upsertMedia(payload, 'Seminars.webp', 'Career seminar')
  const adventures = await upsertMedia(payload, 'Adventures.webp', 'Stroll in a garden')

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteTitle: 'EMMA Foundation | Empowered Muslimah',
      siteDescription:
        'EMMA Foundation - Empowered Muslimah. Supporting and empowering Muslim women through community, retreats, and meaningful connections.',
      footerTagline: 'Empowering Muslim women through community and faith.',
      instagramUrl: 'https://www.instagram.com/emma.foundation/',
      donorboxEmbedUrl:
        'https://donorbox.org/embed/empowering-muslim-women-2?default_interval=o&enable_auto_scroll=true',
      donatePopupHeading: 'Support the Mission',
      navDonateLabel: 'Donate Now',
    },
  })

  await payload.updateGlobal({
    slug: 'home-page',
    data: {
      hero: {
        heading: 'Empowering Muslim Women',
        subheading:
          'Building community, nurturing faith, and creating spaces where Muslim women can thrive together.',
        backgroundImage: banner,
        donateLabel: 'Donate To Our Cause',
      },
      intro: {
        heading: 'What We Do',
        text: 'Creating meaningful experiences that nurture faith, build community, and empower Muslim women.',
      },
      programs: [
        {
          heading: 'Retreats',
          navLabel: 'Retreats',
          anchor: 'retreats',
          eyebrow: 'Local and National',
          body: richText(
            'Step away from the noise of everyday life and immerse yourself in transformative retreat experiences designed exclusively for Muslim women. Our retreats blend spiritual nourishment with sisterhood, creating moments of peace and renewal.',
            'From weekend getaways at local venues to week-long national gatherings, each retreat offers guided reflection, engaging workshops, and the opportunity to forge lasting bonds with like-minded sisters.',
          ),
          image: retreats,
          imageSide: 'left',
          background: 'white',
          ctaLabel: 'Get Retreat Updates',
        },
        {
          heading: 'Career Seminars',
          navLabel: 'Seminars',
          anchor: 'seminars',
          body: richText(
            'Elevate your professional journey through seminars designed to empower Muslim women in the workplace. Our career development programs address the unique challenges and opportunities you face while honoring your values and identity.',
            'Connect with successful Muslim women professionals, gain practical skills, and build a network of sisters who understand your aspirations. From resume workshops to leadership training, we equip you for success.',
          ),
          image: seminars,
          imageSide: 'right',
          background: 'highlight',
          ctaLabel: 'Get Seminar Updates',
        },
        {
          heading: 'Adventures',
          navLabel: 'Adventures',
          anchor: 'adventures',
          body: richText(
            'Discover the beauty of creation while building friendships that last a lifetime. Our outdoor adventures invite Muslim women to explore nature together in a comfortable, supportive environment.',
            "Whether it's hiking scenic trails, kayaking peaceful waters, or camping under the stars, each adventure combines physical activity with spiritual reflection and meaningful connection with your sisters.",
          ),
          image: adventures,
          imageSide: 'left',
          background: 'bg',
          ctaLabel: 'Get Adventure Updates',
        },
      ],
      emailCta: {
        heading: 'Stay Updated on Our Events',
        text: 'Join our community and be the first to know about upcoming retreats, events, and adventures.',
        successMessage: 'JazakAllahu Khairan! You have been subscribed.',
      },
    },
  })

  payload.logger.info('Seed complete: 4 media, site-settings, home-page')
}

const payload = await getPayload({ config })
try {
  await main(payload)
} finally {
  await payload.destroy()
}
process.exit(0)
