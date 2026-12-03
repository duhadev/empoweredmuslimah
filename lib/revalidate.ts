import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

/**
 * Every page reads shared chrome (nav, footer, support links) from the CMS,
 * so any edit revalidates the whole site from the root layout down.
 */
function revalidateAll(req: PayloadRequest) {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // Outside a Next request (e.g. `payload run scripts/seed-redesign.ts`)
    // there is nothing cached to invalidate.
    req.payload.logger.debug('revalidatePath skipped: no Next.js context')
  }
}

/** Rebuild the statically rendered site after an editor saves a global. */
export const revalidateSite: GlobalAfterChangeHook = ({ doc, req }) => {
  revalidateAll(req)
  return doc
}

/** Same, for collection documents (events, team members). */
export const revalidateCollection: CollectionAfterChangeHook = ({ doc, req }) => {
  revalidateAll(req)
  return doc
}

export const revalidateCollectionDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  revalidateAll(req)
  return doc
}
