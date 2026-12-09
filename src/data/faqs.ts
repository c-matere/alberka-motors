export interface BuyerFaq {
  q: string;
  a: string;
  category: string;
}

/** Canonical buyer FAQs shared by the Help Center and the homepage FAQ block. */
export const BUYER_FAQS: BuyerFaq[] = [
  {
    q: 'How does Alberka verify vehicle condition and guarantee genuine mileage?',
    a: 'Every vehicle undergoes strict pre-shipment inspection in Japan by QISJ (Quality Inspection Services Japan) or JEVIC before loading in Yokohama or Kobe. They verify genuine odometer readings against national Japanese registration databases, confirm structural chassis integrity, test vehicle emissions, and issue the official certificate required by Kenya Bureau of Standards (KEBS KS 1515:2000). You receive the original Japanese Export Certificate (Massha-sho) and translated auction sheet.',
    category: 'verification',
  },
  {
    q: 'What is included in the delivered cash price (KES)?',
    a: 'All listed vehicle prices in Kenya Shillings (KES) are 100% all-inclusive delivered cash prices. This covers: 16% VAT, KRA Import Duty (assessed strictly on the official KRA CRSP schedule), Excise Duty, Railway Development Levy (RDL), Import Declaration Fee (IDF), Kilindini Harbour wharfage, CFS terminal gate charges, and original NTSA TIMS logbook transfer directly into your personal or corporate eCitizen account.',
    category: 'pricing',
  },
  {
    q: 'Can I inspect the vehicle on a mechanical lift before purchase?',
    a: 'Yes, absolutely. We have an on-site mechanical inspection bay with a hydraulic vehicle lift at our showroom next to Ganjoni Primary School, Archbishop Makarios Rd, Mombasa. You are welcome to inspect undercarriage components, suspension, chassis rails, and connect your independent computerized OBD scan tool, or bring your personal mechanic.',
    category: 'inspection',
  },
  {
    q: 'How long does ocean transit and customs clearance take?',
    a: 'Pure car carrier ocean transit from Yokohama or Kobe to Kilindini Harbour Mombasa takes 28 to 35 days inside covered RoRo ship decks (NYK Line, MOL, or K-Line). Upon arrival in Mombasa, KRA customs clearance and CFS release take approximately 4 to 7 working days. Physical NTSA inspection and allocation of the latest KDx series metallic number plates take 2 to 3 days.',
    category: 'shipping',
  },
  {
    q: 'Do you deliver vehicles to Nairobi, Kisumu, Eldoret, or Nakuru?',
    a: 'Yes. Following our comprehensive 100-point workshop overhaul (fresh Castrol synthetic fluids, OEM filters, diagnostic scan, and steam extraction detailing), you can collect your car in Mombasa or opt for insured flatbed carrier delivery straight to your doorstep anywhere in Kenya.',
    category: 'delivery',
  },
  {
    q: 'How do I place a custom order for a car from Tokyo auctions?',
    a: 'We provide direct bidding access to over 150,000 weekly lots across USS Tokyo, TAA Yokohama, CAA Chubu, and ARAI. We translate the auction sheet line-by-line, inspect high-resolution chassis photos, agree on your maximum bid ceiling, and secure the vehicle without broker markups.',
    category: 'auction',
  },
];
