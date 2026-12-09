import { MinimalistHero } from './minimalist-hero'

/** The minimalist hero variant, fed with Alberka's own story and the existing Waqas cutout. */
export function MinimalistAlberka() {
  return (
    <MinimalistHero
      className="minimalist-embedded"
      logoText="ALBERKA"
      navLinks={[
        { label: 'HOME', href: '#top' },
        { label: 'IMPORT PROCESS', href: '#import-process' },
        { label: 'JOURNAL', href: '#journal' },
        { label: 'ABOUT US', href: '#ceo-message' },
      ]}
      mainText="Leading Alberka Enterprises Ltd in Mombasa since 2008 — connecting Kenyan drivers to quality vehicles from Japan, the United Kingdom, Germany and Thailand."
      readMoreLink="#ceo-message"
      imageSrc="/team/waqas-facing-forward.webp"
      imageAlt="Waqas Rafique — Chief Executive Officer, Alberka Enterprises Ltd"
      imageClassName="minimalist-portrait"
      overlayText={{ part1: 'Driven by', part2: 'trust.' }}
      locationText="Mombasa, Kenya"
    />
  )
}

export default MinimalistAlberka
