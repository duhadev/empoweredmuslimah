import { revalidatePath } from 'next/cache'
import type { GlobalAfterChangeHook } from 'payload'

/** Rebuild the statically rendered site after an editor saves a global. */
export const revalidateSite: GlobalAfterChangeHook = ({ doc, req }) => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // Outside a Next request (e.g. `payload run scripts/seed.ts`) there is
    // nothing cached to invalidate.
    req.payload.logger.debug('revalidatePath skipped: no Next.js context')
  }
  return doc
}
