import Elias from './elias-author-hero'

/** Alberka's founder portrait and editorial name lockup. The full CEO message follows below the hero. */
export function EliasAlberka() {
  return (
    <Elias
      brand={{ name: '', href: '#top' }}
      name={{ first: 'Waqas', last: 'Rafique' }}
      intro={{
        roles: ['Chief Executive Officer', 'Est. 2008'],
        headline: [],
        description:
          'Quality vehicles from Japan, the United Kingdom, Germany and Thailand, sourced for drivers in Kenya.',
        action: { label: 'Read the CEO message', href: '#ceo-message' },
      }}
      portrait={{
        src: '/team/waqas-facing-forward.webp',
        alt: 'Waqas Rafique, Chief Executive Officer of Alberka Enterprises Ltd',
        width: 2048,
        height: 2048,
      }}
    />
  )
}

export default EliasAlberka
