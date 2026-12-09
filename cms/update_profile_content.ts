/**
 * One-off content alignment: bring CMS copy in line with the verified
 * company profile — Established 2008, imports from Japan/UK/Germany/Thailand.
 */
import { getPayload } from 'payload'
import configPromise from './payload.config'

async function run() {
  const payload = await getPayload({ config: configPromise })

  // --- Site settings -------------------------------------------------------
  console.log('Updating site settings...')
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      businessName: 'Alberka Enterprises Limited',
      tagline: 'Quality Vehicle Imports · Japan, UK, Germany & Thailand · Est. 2008',
      foundedYear: '2008',
      footerNotice:
        '© 2026 Alberka Enterprises Limited. Quality Vehicle Imports. Mombasa, Kenya.',
    },
  })

  // --- About page ----------------------------------------------------------
  console.log('Updating about page...')
  const about = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'about' } },
    limit: 1,
  })

  if (about.docs.length > 0) {
    await payload.update({
      collection: 'pages',
      id: about.docs[0].id,
      data: {
        badge: 'ABOUT ALBERKA ENTERPRISES · ESTABLISHED 2008',
        heroTitle: '18+ Years in Kenya. 4,000+ Verified Imports.',
        heroSubtitle:
          'Established in 2008, Alberka Enterprises Ltd is a trusted automotive dealership based in Mombasa, Kenya, specialising in the importation, sourcing and sale of quality motor vehicles from Japan, the United Kingdom, Germany and Thailand.',
        stats: [
          { label: 'FOUNDED', value: 'Year 2008', description: '18+ years of operation' },
          { label: 'CARS DELIVERED', value: '4,000+ Vehicles', description: 'Kenya clients nationwide' },
          {
            label: 'IMPORTS FROM',
            value: 'Japan · UK · Germany · Thailand',
            description: 'Luxury, executive, family & commercial',
          },
          { label: 'WARRANTY', value: '5,000 KM Written', description: 'Supported by in-house workshop' },
        ],
        features: [
          {
            title: 'Direct Global Sourcing',
            subtitle: 'Japan · UK · Germany · Thailand',
            description:
              'We source quality motor vehicles directly from trusted markets in Japan, the United Kingdom, Germany and Thailand. Our diverse collection covers luxury cars, executive saloons, SUVs, family vehicles and commercial vehicles, selected for condition, provenance and value.',
            points: [
              { item: 'Luxury, executive, family and commercial vehicles' },
              { item: 'Verified mileage and transparent, competitive pricing' },
              { item: 'Original export and inspection documentation provided' },
            ],
          },
          {
            title: 'Direct Port Entry & Showroom Handover',
            subtitle: 'Logistical Continuity',
            description:
              'Vehicles are cleared through Mombasa Port and prepared at our Tangana Road facility before handover at our Mombasa showroom or delivery nationwide. They are never parked in unmonitored holding yards.',
            points: [
              { item: 'Secured bonded storage in Mombasa' },
              { item: 'Full workshop preparation before handover' },
            ],
          },
        ],
      },
    })
    console.log('  about page updated')
  }

  // --- Overview (home) metrics --------------------------------------------
  console.log('Updating overview stats...')
  const overview = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'overview' } },
    limit: 1,
  })

  if (overview.docs.length > 0) {
    const stats = (overview.docs[0].stats ?? []).map((stat) =>
      stat.label === 'YEARS IN KENYA'
        ? { ...stat, value: '18+ Years', description: 'Established in 2008' }
        : stat,
    )
    await payload.update({
      collection: 'pages',
      id: overview.docs[0].id,
      data: { stats },
    })
    console.log('  overview stats updated')
  }

  console.log('Profile content alignment complete.')
}

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Profile content update failed:', err)
    process.exit(1)
  })
