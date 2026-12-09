import Elias from './elias-author-hero'
import type { EliasBook, EliasProps } from './elias-author-hero'

const CARDS: EliasBook[] = [
  {
    label: 'Our sourcing',
    title: 'Four Markets',
    coverLines: ['Four', 'quality', 'markets'],
    topics: ['Japan', 'UK', 'Germany', 'Thailand'],
    art: 'sunrise',
    colors: { cover: '#f7f7f7', type: '#222222', spine: '#DC2626' },
    chapter: 'Chapter one',
    chapterTitle: 'Sourced with care',
    text: 'Quality vehicles sourced from Japan, the United Kingdom, Germany and Thailand, brought closer to Kenyan drivers.'
  },
  {
    label: 'How you can buy',
    title: 'Cash Purchase',
    coverLines: ['Cash', 'direct', 'buy'],
    topics: ['Transparent', 'Straightforward', 'Fast'],
    art: 'lamp',
    colors: { cover: '#f7f7f7', type: '#222222', spine: '#6a6a6a' },
    chapter: 'Chapter one',
    chapterTitle: 'A clear price',
    text: 'Enjoy a straightforward vehicle purchase with competitive pricing and a smooth buying experience.'
  },
  {
    label: 'How you can buy',
    title: 'Bank Finance',
    coverLines: ['Bank', 'finance', 'options'],
    topics: ['Flexible', 'Supported', 'Local'],
    art: 'path',
    colors: { cover: '#f7f7f7', type: '#222222', spine: '#222222' },
    chapter: 'Chapter one',
    chapterTitle: 'Behind the wheel',
    text: 'Get behind the wheel of your preferred vehicle through available bank financing options.'
  },
  {
    label: 'How you can buy',
    title: 'Hire Purchase',
    coverLines: ['Hire', 'pay', 'later'],
    topics: ['Instalments', 'Agreed terms', 'Flexible'],
    art: 'days',
    colors: { cover: '#f7f7f7', type: '#222222', spine: '#DC2626' },
    chapter: 'Chapter one',
    chapterTitle: 'Pay your way',
    text: 'Flexible instalment payment arrangements, subject to agreed terms and conditions.'
  }
]

const LETTER: NonNullable<EliasProps['letter']> = {
  eyebrow: 'A note from our CEO',
  greeting: 'Dear driver,',
  stamp: 'Seal & send',
  postmark: 'Alberka',
  seal: 'A',
  sealing: 'Sent with trust',
  messages: [
    'We will source only quality vehicles from Japan, the United Kingdom, Germany and Thailand.',
    'We will keep every purchase clear, honest and straightforward.',
    'We will stand behind the cars we sell and the people who drive them.',
    'We will keep earning the trust Mombasa has shown us since 2008.'
  ],
  counter: 'Note'
}

/**
 * The Elias editorial hero, fed with Alberka's own story. Runs the full motion design: ink splash, spotlight,
 * custom cursor, self-writing letter and the on-screen gating that pauses them while the hero is off screen.
 */
export function EliasAlberka() {
  return (
    <Elias
      brand={{ name: '', href: '#top' }}
      name={{ first: 'Waqas', last: 'Rafique' }}
      intro={{
        roles: ['CEO', 'Est. 2008'],
        headline: ['Driven by trust.', 'Defined by quality.'],
        description:
          'Leading Alberka Enterprises Ltd in Mombasa since 2008 — connecting Kenyan drivers to quality vehicles from Japan, the United Kingdom, Germany and Thailand.'
      }}
      portrait={{
        src: '/team/waqas-rafique.png',
        alt: 'Waqas Rafique — Chief Executive Officer, Alberka Enterprises Ltd',
        width: 1199,
        height: 1312
      }}
      books={CARDS}
      bookCard={{ href: '#ceo-message', open: 'Read', close: 'Close and show the next card', folio: '1' }}
      letter={LETTER}
    />
  )
}

export default EliasAlberka
