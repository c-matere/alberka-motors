import { getPayload } from 'payload'
import config from './payload.config'

const payload = await getPayload({ config })

await payload.updateGlobal({
  slug: 'site-settings',
  data: {
    phone: '+254 790 890856',
    whatsappNumber: '254790890856',
  },
})

console.log('site-settings updated')

process.exit(0)
