/**
 * Seeds the content the redesign added (events, team, FAQ, about, support,
 * new program fields) from content/site-copy.md.
 *
 * Idempotent and additive: it only creates documents that do not exist yet
 * and only fills fields that are still empty. Anything an editor has already
 * changed in the admin is left alone, so it is safe against production.
 *
 *   npm run seed:redesign
 */
import { getPayload, type Payload } from 'payload'

import config from '../payload.config'

type Inline = string | { text: string; url: string }

function paragraph(...parts: Inline[]) {
  return {
    type: 'paragraph',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    textFormat: 0,
    textStyle: '',
    children: parts.map((part) => {
      const text = (t: string) => ({ type: 'text', text: t, format: 0, style: '', mode: 'normal', detail: 0, version: 1 })
      if (typeof part === 'string') return text(part)
      return {
        type: 'link',
        format: '' as const,
        indent: 0,
        version: 3,
        direction: 'ltr' as const,
        fields: { url: part.url, newTab: /^https?:/.test(part.url), linkType: 'custom' },
        children: [text(part.text)],
      }
    }),
  }
}

function richText(...paragraphs: Inline[][]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: paragraphs.map((parts) => paragraph(...parts)),
    },
  }
}

const isEmpty = (v: unknown) =>
  v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0)

/** Keep every existing value; take the default only where the field is empty. */
function fillEmpty<T extends Record<string, unknown>>(existing: object, defaults: T): Partial<T> {
  const current = existing as Record<string, unknown>
  const out: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(defaults)) {
    if (isEmpty(current[key])) out[key] = value
  }
  return out as Partial<T>
}

const INSTAGRAM_URL = 'https://www.instagram.com/emma.foundation/'

const events = [
  {
    title: 'Into the Mountains',
    slug: 'palm-springs-2027',
    programType: 'retreats' as const,
    eyebrow: 'EMMA National Retreat',
    subtitle: 'Palm Springs 2027',
    summary: 'Sometimes, stepping away is exactly what we need to reconnect.',
    body: richText(
      [
        'Inspired by the Prophet ﷺ, who retreated into the mountains for reflection, EMMA Foundation invites you on an adventure of sisterhood, spiritual reflection, breathtaking scenery and meaningful connection.',
      ],
      [
        "This isn't a typical retreat. We're trading quiet weekends for mountain excursions, scenic hikes, exploration and laughter, while making space to reconnect with ourselves and with Allah.",
      ],
    ),
    // Noon Pacific on each day, so the calendar day is right in every US zone.
    startDate: '2027-01-21T20:00:00.000Z',
    endDate: '2027-01-25T20:00:00.000Z',
    timeText: 'January 21–25, 2027',
    location: 'Palm Springs, California',
    speaker: 'Ustadha Lena Tleib',
    priceText: '$1,785 per person',
    spotsText: 'Only 11 spots available.',
    details: [
      { label: 'Where', value: 'Palm Springs, California' },
      { label: 'When', value: 'January 21–25, 2027' },
      { label: 'Speaker', value: 'Ustadha Lena Tleib' },
      { label: 'Cost', value: '$1,785 per person' },
      { label: 'Stay', value: 'Shared accommodations in the mountains' },
      { label: 'Meals', value: 'Most meals included' },
    ],
    audience:
      'Women with a moderate fitness level who are comfortable with long walks and outdoor activity. Sleeping accommodations are shared.',
    // The Palm Springs Donorbox link is not known yet: the page shows
    // "Registration opening soon" until an editor fills it in.
    registerUrl: '',
    registerLabel: 'Register on Donorbox',
    featured: true,
    status: 'open' as const,
  },
  {
    title: "MASCON 2026 Women's Entertainment Night",
    slug: 'mascon-2026-womens-entertainment-night',
    programType: 'seminars' as const,
    eyebrow: 'MASCON 2026',
    subtitle: 'Comedian Yasmin Elhady headlines',
    summary: 'Kick back, relax and get ready to laugh.',
    body: richText([
      'Comedian Yasmin Elhady headlines, and Executive Producer Jameeleh Sheloh emcees an evening of performances by talented Muslim women. Bring your friends and enjoy a night out together.',
    ]),
    // 4:15–6:00 PM Central (UTC-6 in December).
    startDate: '2026-12-27T22:15:00.000Z',
    endDate: '2026-12-28T00:00:00.000Z',
    timeText: 'Sunday, December 27, 2026, 4:15–6:00 PM',
    location: 'McCormick Place, Chicago, IL',
    address: '2301 S Martin Luther King Dr, Chicago, IL 60616',
    priceText: 'Free. Suggested donation of $10 to EMMA Foundation.',
    details: [
      { label: 'When', value: 'Sunday, December 27, 2026, 4:15–6:00 PM' },
      { label: 'Where', value: 'McCormick Place, 2301 S Martin Luther King Dr, Chicago, IL 60616' },
      { label: 'Cost', value: 'Free. Suggested donation of $10 to EMMA Foundation.' },
      { label: 'For', value: 'Women and children only. Spots are limited.' },
    ],
    note: 'MASCON registration is also required (masconvention.org).',
    registerUrl: 'https://donorbox.org/events/984777/steps/choose_tickets',
    registerLabel: 'Register on Donorbox',
    featured: false,
    status: 'open' as const,
  },
]

const team: { name: string; role: string; group: 'board' | 'team' | 'volunteers'; bio?: string }[] = [
  {
    name: 'Leena Suleiman',
    role: 'President & Founder',
    group: 'board',
    bio: 'Leena is a co-founder of EMMA Foundation. She is a REALTOR® whose passion for real estate matches her love of serving others. She has worked at architecture firms and nonprofits, and she weaves her creativity and her love for people into events, spaces and life changes, and into her career. She loves nature, stories, writing, good food and quality time with loved ones.',
  },
  {
    name: 'Sadaf Fatani',
    role: 'Treasurer & Board Member',
    group: 'board',
    bio: 'Sadaf is the Treasurer of EMMA Foundation. She is a licensed CPA and works as a Cost Control Consultant at a renewable energy firm. A kind-hearted daughter and a supportive sister and friend, she spends her free time with family, traveling, giving back to the community and reading.',
  },
  { name: 'Noor Dwaik', role: 'Secretary & Board Member', group: 'board' },
  { name: 'Nesreen Shatila', role: 'Graphic Designer', group: 'team' },
  { name: 'Fajjar Butt', role: 'Event Coordinator', group: 'team' },
  { name: 'Lamies Abuakar', role: 'Event Coordinator', group: 'team' },
  {
    name: 'Maha Khatib',
    role: 'Retreat Chef',
    group: 'team',
    bio: 'Maha owns MK Catering, a business she started a few years ago and is now refreshing with a new brand and website. A proud mom of two, she loves volleyball, reading and, of course, eating. Her love language is food, and she has always cherished hosting and feeding others. As one of the anchoring organizers of the very first retreat, Maha brings both experience and enthusiasm, and she is confident this one will be even better, InshaAllah. She looks forward to meeting everyone and sharing the menu she and Heifa curated.',
  },
  {
    name: 'Heifa Odeh',
    role: 'Retreat Chef',
    group: 'team',
    bio: "Heifa is a Palestinian food blogger, recipe developer and the author of the cookbook Dine in Palestine. She loves teaching others to cook and preserving the recipes of her heritage. When she isn't in the kitchen, you'll find her at the gym or out with family and friends.",
  },
  {
    name: 'Maysoon Yassin',
    role: 'Retreat Yoga Instructor',
    group: 'team',
    bio: "Maysoon has been a fitness instructor for 28 years and a certified yoga teacher (200-hour) for 12. She coaches spin, strength and yoga at SPENGA in Mokena, Illinois, helping clients build physical and mental resilience. The eldest of eight, a mother of five and a grandmother of six, she embodies strength, balance and compassion. Guided by her faith as a Muslim woman, she champions wellness of body, mind and spirit as a way to serve oneself, one's family and one's community.",
  },
  { name: 'Hinna Fatani', role: 'Volunteer', group: 'volunteers' },
  {
    name: 'Manar J',
    role: 'Volunteer',
    group: 'volunteers',
    bio: "Manar brings a passion for design, education and community building to her work, with a professional background in designing digital experiences across industries. Her love for Qur'anic education and Arabic has grown through years of study with teachers and at Qalam Institute. Through teaching and community service, she hopes to create welcoming spaces where others can learn, grow and strengthen their connection with the Qur'an.",
  },
  { name: 'Rifah Odeh', role: 'Volunteer', group: 'volunteers' },
  { name: 'Esra Daghestani', role: 'Volunteer', group: 'volunteers' },
]

const faqItems = [
  {
    question: 'What is EMMA Foundation?',
    answer: richText([
      'EMMA stands for Empowered Muslimah, and that is exactly our goal. We create programs and spaces that elevate and empower Muslim women where our community needs it most. Through retreats, seminars and adventures, we support women mentally, emotionally, physically and spiritually.',
    ]),
  },
  {
    question: 'Who does EMMA serve?',
    answer: richText([
      'Adult Muslim women, primarily. We have also served, and plan to keep serving, other parts of the ummah.',
    ]),
  },
  {
    question: 'Why does EMMA exist when there are so many other nonprofits?',
    answer: richText([
      "EMMA fills gaps our community needs but isn't getting, and complements similar programs where the need is greater than any one organization can meet.",
    ]),
  },
  {
    question: 'Does EMMA collaborate with other organizations?',
    answer: richText([
      "Often. We're a small nonprofit, and working with others lets us serve the community better. We have partnered with the Muslim American Society (MAS), Mecca Center, Ilham Collective, Art & Wilderness Institute and Arctic Training Center, and we look forward to connecting with more organizations to serve our ummah.",
    ]),
  },
  {
    question: 'Is EMMA Foundation a 501(c)(3)?',
    answer: richText([
      'Yes. EMMA Foundation is a registered 501(c)(3) nonprofit, and donations are tax-deductible. Our EIN is [EIN].',
    ]),
  },
  {
    question: 'How do I volunteer with EMMA?',
    answer: richText(["We'd love to have you. Fill out our ", { text: 'volunteer form', url: '/volunteer' }, '.']),
  },
  {
    question: 'Your events sell out quickly. How do I hear about them in time?',
    answer: richText([
      'Join our ',
      { text: 'WhatsApp group', url: '/stay-connected' },
      ', or follow us on Instagram at ',
      { text: '@emma.foundation', url: INSTAGRAM_URL },
      ' for real-time registration updates.',
    ]),
  },
]

const registrationLabels: Record<string, string> = {
  retreats: 'Retreat Registration',
  seminars: 'Seminar Registration',
  adventures: 'Adventure Registration',
}

/** The live Donorbox embed URL without its /embed prefix and widget params. */
function donorboxPageUrl(embedUrl: string | null | undefined): string {
  if (!embedUrl) return ''
  try {
    const url = new URL(embedUrl)
    url.pathname = url.pathname.replace(/^\/embed\//, '/')
    url.search = ''
    return url.toString()
  } catch {
    return ''
  }
}

async function seedEvents(payload: Payload) {
  for (const event of events) {
    const found = await payload.find({
      collection: 'events',
      where: { slug: { equals: event.slug } },
      limit: 1,
      depth: 0,
    })
    if (found.docs[0]) {
      payload.logger.info(`event exists, left as is: ${event.slug}`)
      continue
    }
    await payload.create({ collection: 'events', data: event })
    payload.logger.info(`event created: ${event.slug}`)
  }
}

async function seedTeam(payload: Payload) {
  for (const [i, member] of team.entries()) {
    const found = await payload.find({
      collection: 'team-members',
      where: { name: { equals: member.name } },
      limit: 1,
      depth: 0,
    })
    if (found.docs[0]) continue
    await payload.create({ collection: 'team-members', data: { ...member, order: (i + 1) * 10 } })
    payload.logger.info(`team member created: ${member.name}`)
  }
}

async function seedGlobals(payload: Payload) {
  const faq = await payload.findGlobal({ slug: 'faq', depth: 0 })
  if (isEmpty(faq.items)) {
    await payload.updateGlobal({ slug: 'faq', data: { items: faqItems } })
    payload.logger.info('faq filled')
  }

  const about = await payload.findGlobal({ slug: 'about-page', depth: 0 })
  const aboutPatch = fillEmpty(about, {
    eyebrow: 'About',
    heading: 'Who Is EMMA',
    intro:
      "EMMA stands for Empowered Muslimah. We're a small team of volunteers, professionals and friends who build the programs we wished existed for Muslim women.",
  })
  if (Object.keys(aboutPatch).length) {
    await payload.updateGlobal({ slug: 'about-page', data: aboutPatch })
    payload.logger.info(`about-page filled: ${Object.keys(aboutPatch).join(', ')}`)
  }

  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const support = await payload.findGlobal({ slug: 'support', depth: 0 })
  const supportPatch = fillEmpty(support, {
    donateUrl: donorboxPageUrl(settings.donorboxEmbedUrl),
    donateLead:
      'Your gift funds retreats, seminars and adventures for Muslim women. EMMA Foundation is a 501(c)(3), and every donation is tax-deductible.',
    ein: '[EIN]',
    volunteerLead:
      'Give your time and skills to help create spaces where Muslim women grow together. We need hands for event setup, hospitality, design, cooking and more.',
    stayConnectedLead:
      'Our events fill quickly. Join the WhatsApp group to hear about registration the moment it opens.',
    instagramHandle: '@emma.foundation',
    instagramUrl: settings.instagramUrl || INSTAGRAM_URL,
  })
  if (Object.keys(supportPatch).length) {
    await payload.updateGlobal({ slug: 'support', data: supportPatch })
    payload.logger.info(`support filled: ${Object.keys(supportPatch).join(', ')}`)
  }
}

async function seedPrograms(payload: Payload) {
  const home = await payload.findGlobal({ slug: 'home-page', depth: 0 })
  const banner = await payload.find({
    collection: 'media',
    where: { filename: { equals: 'Banner.webp' } },
    limit: 1,
    depth: 0,
  })
  const bannerId = banner.docs[0]?.id

  let changed = false
  const programs = (home.programs ?? []).map((program) => {
    const next = { ...program }
    if (!next.slug) {
      next.slug = program.anchor
      changed = true
    }
    if (!next.registrationLabel && registrationLabels[program.anchor]) {
      next.registrationLabel = registrationLabels[program.anchor]
      changed = true
    }
    // As on the board: Retreats and Adventures pair their photo with the
    // hibiscus banner; Seminars and every remaining slot show a "Photo"
    // placeholder until the client adds one.
    if (isEmpty(next.collageImages) && bannerId && program.anchor !== 'seminars') {
      next.collageImages = [bannerId]
      changed = true
    }
    return next
  })
  if (changed) {
    await payload.updateGlobal({ slug: 'home-page', data: { programs } })
    payload.logger.info('home-page programs: filled empty slug / registrationLabel / collageImages')
  }
}

const payload = await getPayload({ config })
await seedEvents(payload)
await seedTeam(payload)
await seedGlobals(payload)
await seedPrograms(payload)
payload.logger.info('seed:redesign done')
process.exit(0)
