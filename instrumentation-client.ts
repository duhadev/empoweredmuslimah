import { initBotId } from 'botid/client/core'

// Invisible bot check for the WhatsApp invite (see app/(frontend)/api/whatsapp).
initBotId({
  protect: [{ path: '/api/whatsapp', method: 'POST' }],
})
