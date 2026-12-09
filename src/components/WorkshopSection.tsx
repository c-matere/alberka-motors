import React, { useState, useEffect } from 'react';
import { CmsPage } from '../services/cmsContent';
import {
  FileCheck2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Clock,
  MessageCircle
} from 'lucide-react';

interface WorkshopSectionProps {
  pageData?: CmsPage;
  onOpenWhispers?: () => void;
  onExploreFleet?: () => void;
}

const Eyebrow: React.FC<{ children: React.ReactNode; className?: string; accent?: boolean }> = ({
  children,
  className = '',
  accent = false,
}) => (
  <p
    className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a] ${className}`}
  >
    {accent && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" aria-hidden="true" />}
    <span>{children}</span>
  </p>
);

export const WorkshopSection: React.FC<WorkshopSectionProps> = ({
  pageData,
  onOpenWhispers,
  onExploreFleet,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryData, setInquiryData] = useState({
    name: '',
    phone: '',
    targetCar: 'Toyota Land Cruiser Prado TX-L',
    maxBudgetKes: '3,800,000',
    preferredYear: '2018 - 2019',
    fuelPreference: 'Petrol / Hybrid',
    notes: '',
  });

  // Hash-based stage synchronization for footer deep links
  useEffect(() => {
    const syncStageFromHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('auction-grades') || hash.includes('stage-01') || hash.includes('stage-auction-grades')) {
        setActiveStep(0);
      } else if (hash.includes('damage-report') || hash.includes('jevic') || hash.includes('stage-02') || hash.includes('stage-damage-report') || hash.includes('stage-jevic')) {
        setActiveStep(1);
      } else if (hash.includes('shipping') || hash.includes('tracking') || hash.includes('stage-03') || hash.includes('stage-shipping') || hash.includes('stage-tracking')) {
        setActiveStep(2);
      } else if (hash.includes('customs') || hash.includes('stage-04')) {
        setActiveStep(3);
      } else if (hash.includes('ntsa') || hash.includes('stage-05')) {
        setActiveStep(4);
      } else if (hash.includes('overhaul') || hash.includes('stage-06') || hash.includes('stage-overhaul')) {
        setActiveStep(5);
      }
    };
    syncStageFromHash();
    window.addEventListener('hashchange', syncStageFromHash);
    return () => window.removeEventListener('hashchange', syncStageFromHash);
  }, []);

  // The 6-Stage Japanese Direct Import Protocol
  const importSteps = [
    {
      id: 'auction-selection',
      number: '01',
      title: 'Tokyo Auction Sourcing & Live Bidding',
      tagline: 'Access 150,000+ verified vehicles weekly across USS Tokyo, TAA, CAA, and JU',
      duration: 'Day 1 – 4',
      badge: 'JAPANESE AUCTION HALLS',
      description:
        'We connect you directly to the premier Japanese auto auctions (USS Tokyo, TAA Yokohama, CAA Chubu, and ARAI). Every car is personally vetted with its original Japanese auction inspection sheet translated line-by-line before auction day. We lock your maximum bid limit in advance — you never pay a single yen above your agreed budget.',
      checklist: [
        'Live access to 150,000+ weekly lots across USS Tokyo, TAA, CAA, & JAA',
        'Certified auction grades 4.0, 4.5, 5.0, and S only (zero R/accident cars)',
        'Full Japanese auction inspector notes translated (undercarriage, tire wear, options)',
        'Pre-bidding deposit locked with transparent fixed fee structure',
      ],
      deliverable: 'Original Japanese Auction Sheet & Translated Condition Dossier',
    },
    {
      id: 'pre-export-inspection',
      number: '02',
      title: 'Pre-Export JEVIC / QISJ Certification',
      tagline: 'Mandatory KEBS KS 1515:2000 roadworthiness & verified mileage testing',
      duration: 'Day 5 – 10',
      badge: 'YOKOHAMA / KOBE PORT',
      description:
        'Before any vehicle is loaded onto an ocean vessel, it undergoes strict pre-shipment inspection in Japan by QISJ (Quality Inspection Services Japan) or JEVIC. They verify genuine odometer readings against national Japanese registration databases, confirm structural chassis integrity, test vehicle emissions, and issue the official certificate required by Kenya Bureau of Standards (KEBS).',
      checklist: [
        'QISJ or JEVIC Odometer Certification (zero rollbacks guaranteed)',
        'KEBS KS 1515:2000 8-year age rule compliance verification',
        'Radiation level screening and biosecurity chemical wash at port yard',
        'Acquisition of original Japanese Export Certificate (Massha-sho)',
      ],
      deliverable: 'Official QISJ / JEVIC Roadworthiness & Odometer Certificate',
    },
    {
      id: 'roro-shipping',
      number: '03',
      title: 'RoRo Ocean Shipping to Mombasa',
      tagline: '28 to 35-day voyage on dedicated pure car carriers with full marine transit insurance',
      duration: 'Day 12 – 40',
      badge: 'INDIAN OCEAN TRANSIT',
      description:
        'Your car is loaded inside dedicated Roll-on/Roll-off (RoRo) pure car carriers operated by top global maritime lines (NYK Line, MOL, or K-Line). Every vehicle is parked inside covered ship decks to protect against ocean salt spray and weather. Comprehensive marine transit insurance covers the vehicle against total loss, damage, or maritime general average from Yokohama to Kilindini Harbour.',
      checklist: [
        'Covered internal ship deck parking on pure car carriers (NYK / MOL / K-Line)',
        'Full marine cargo transit insurance (CIF coverage to Port of Mombasa)',
        'Real-time vessel tracking via AIS satellite transponder',
        'Original Bill of Lading (B/L) issued and dispatched via international courier',
      ],
      deliverable: 'Original Ocean Bill of Lading (B/L) & Marine Insurance Certificate',
    },
    {
      id: 'port-clearance',
      number: '04',
      title: 'Mombasa Port & KRA Customs Clearing',
      tagline: 'Transparent CRSP valuation, duty payment, and licensed CFS handling',
      duration: 'Day 41 – 47',
      badge: 'KILINDINI HARBOUR / CFS',
      description:
        'Upon arrival at the Port of Mombasa, our in-house licensed clearing agents lodge the customs entry on KRA Simba / iCMS. Duty is assessed transparently against the published KRA Current Retail Selling Price (CRSP) schedule without arbitrary markups. We settle Port Authority (KPA) wharfage, CFS terminal handling, and radiation clearance smoothly to avoid costly demurrage.',
      checklist: [
        'KRA Customs declaration lodged via iCMS / Simba system',
        'Accurate duty assessment using official KRA CRSP schedule',
        'KPA port handling, CFS gate charges, and terminal fees cleared',
        'Zero demurrage guarantee through pre-arrival documentation lodging',
      ],
      deliverable: 'KRA Customs Clearance Entry, Payment Receipts & Port Gate Pass',
    },
    {
      id: 'ntsa-registration',
      number: '05',
      title: 'NTSA Inspection & Registration (KDx Series)',
      tagline: 'Official TIMS inspection, new generation metallic number plates & logbook transfer',
      duration: 'Day 48 – 50',
      badge: 'NTSA PORTAL REGISTRATION',
      description:
        'The vehicle is presented for physical inspection by the National Transport and Safety Authority (NTSA) at the Mombasa inspection center. We process the latest KDx series metallic number plates, secure the third license sticker, and facilitate the electronic logbook transfer directly into your personal or corporate eCitizen TIMS account.',
      checklist: [
        'Physical NTSA vehicle inspection clearance',
        'Allocation of latest KDx series metallic number plates',
        'Third license sticker mounted on front windscreen',
        'Direct online logbook transfer to your eCitizen / TIMS account',
      ],
      deliverable: 'Original NTSA Logbook & KDx Series Number Plates',
    },
    {
      id: 'handover-delivery',
      number: '06',
      title: '100-Point Overhaul & Nationwide Delivery',
      tagline: 'Fresh Castrol synthetic fluids, OBD scan, detailing, and showroom collection or carrier drop',
      duration: 'Day 51 – 52',
      badge: 'GANJONI SHOWROOM / DOOR-TO-DOOR',
      description:
        'Before you drive away, your vehicle arrives at our technical workshop next to Ganjoni Primary School, Mombasa. Our certified technicians execute a 100-point mechanical overhaul: fresh Castrol EDGE synthetic oil, OEM filters, hybrid battery diagnostics, and deep steam extraction detailing. Collect your keys in Mombasa or receive flatbed carrier delivery straight to Nairobi, Kisumu, Eldoret, or Nakuru.',
      checklist: [
        '100-point bumper-to-bumper mechanical and electrical overhaul',
        'Fresh Castrol EDGE synthetic engine oil and genuine OEM filter',
        'Deep steam detailing, paint sealant, and interior sanitization',
        'Collection at our Mombasa showroom or flatbed carrier delivery nationwide',
      ],
      deliverable: 'Signed 100-Point Inspection Dossier & Clean Vehicle Handover',
    },
  ];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Persist to CMS Leads database
    fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: inquiryData.name,
        phone: inquiryData.phone,
        vehicleName: inquiryData.targetCar,
        type: 'custom-import',
        status: 'new',
        notes: `Custom Import Request: Budget KES ${inquiryData.maxBudgetKes}, Preferred Year: ${inquiryData.preferredYear}, Fuel: ${inquiryData.fuelPreference}. Notes: ${inquiryData.notes}`,
      }),
    }).catch(() => {});

    // Open formatted WhatsApp message
    const msg = encodeURIComponent(
      `Hello Alberka Enterprises Concierge, my name is ${inquiryData.name} (${inquiryData.phone}).\n\nI would like to inquire about importing on order:\n• Vehicle: ${inquiryData.targetCar}\n• Target Year: ${inquiryData.preferredYear}\n• Budget: KES ${inquiryData.maxBudgetKes}\n• Fuel: ${inquiryData.fuelPreference}\n${inquiryData.notes ? `• Special Notes: ${inquiryData.notes}\n` : ''}\nPlease share the latest Tokyo auction options and estimated CIF Mombasa breakdown.`
    );
    window.open(`https://wa.me/254790890856?text=${msg}`, '_blank');
    setInquirySubmitted(true);
  };

  const inputClass =
    'w-full rounded-[10px] bg-[#f7f7f7] px-4 py-2.5 text-[14px] text-[#222222] placeholder:text-[#a0a0a0] transition-colors focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#222222]';
  const labelClass = 'mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6a6a6a]';

  return (
    <section className="relative w-full bg-[#f7f7f7] px-4 py-16 text-[#222222] sm:px-8 sm:py-20">
      <div className="relative z-10 mx-auto w-full max-w-[1280px] space-y-16 sm:space-y-20">

        {/* 1 · Editorial header */}
        <header className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow accent>
              {pageData?.badge || 'DIRECT JAPANESE SOURCING · PORT OF MOMBASA'}
            </Eyebrow>
            <h1 className="mt-5 max-w-[18ch] text-[34px] font-semibold leading-[1.03] tracking-[-0.04em] text-[#222222] sm:mt-6 sm:text-[48px] lg:text-[58px]">
              {pageData?.heroTitle || 'The Direct Japanese Import Process'}
            </h1>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#e4e4e4] lg:pl-10">
            <p className="text-[14.5px] leading-[1.75] text-[#6a6a6a] sm:text-[15px]">
              {pageData?.heroSubtitle ||
                'From Tokyo auction halls to Kilindini Harbour customs clearance and nationwide handover. Zero broker markups, genuine auction sheets, and complete transparency.'}
            </p>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8a8a8a]">
              Tokyo → Mombasa → Nationwide
            </p>
          </div>
        </header>

        {/* 2 · Cinema band + key pillars */}
        <div className="space-y-5 sm:space-y-6">
          <div className="group relative aspect-[16/10] max-h-[620px] min-h-[320px] w-full overflow-hidden rounded-[20px] bg-[#141414] sm:aspect-[16/9] sm:min-h-[440px] sm:rounded-[24px] md:min-h-[520px] lg:aspect-[21/9]">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full scale-100 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            >
              <source src="/videos/flatbed-delivery.mp4" type="video/mp4" />
            </video>

            <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/35 to-black/10 p-5 sm:p-8 md:p-12">
              <div className="max-w-2xl space-y-2 text-left">
                <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/65 sm:text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                  Nationwide flatbed transit · 100-point overhaul
                </span>
                <h2 className="text-[22px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[30px] md:text-[38px]">
                  Precision Overhaul &amp; Nationwide Flatbed Delivery
                </h2>
                <p className="max-w-xl text-[12.5px] leading-relaxed text-white/70 sm:text-[14px]">
                  Every vehicle is inspected on Japanese soil, shipped in covered car carriers, cleared through KRA customs, fully overhauled at our Mombasa facility, and delivered safely to your doorstep.
                </p>
              </div>
            </div>
          </div>

          {/* Key import pillars — hairline metrics on a white surface */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 rounded-[14px] bg-white p-6 text-left sm:p-8 md:grid-cols-4">
            {[
              { label: 'Weekly auction fleet', value: '150,000+ Cars', note: 'USS Tokyo, TAA, CAA, JU' },
              { label: 'Ocean transit duration', value: '28 – 35 Days', note: 'Yokohama/Kobe to Mombasa' },
              { label: 'Export verification', value: '100% QISJ / JEVIC', note: 'Certified genuine mileage' },
              { label: 'Customs duty pricing', value: 'KRA CRSP Sched.', note: 'No arbitrary broker markups' },
            ].map((pillar, i) => (
              <div
                key={pillar.label}
                className={i > 0 ? 'md:border-l md:border-[#e4e4e4] md:pl-6' : ''}
              >
                <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6a6a6a]">
                  {pillar.label}
                </span>
                <span className="block text-[20px] font-semibold tracking-[-0.02em] text-[#222222] tabular-nums sm:text-[24px]">
                  {pillar.value}
                </span>
                <span className="mt-0.5 block text-[12px] leading-snug text-[#6a6a6a]">{pillar.note}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 · Interactive 6-stage timeline */}
        <div id="import-timeline" className="scroll-mt-24 space-y-6 text-left">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow accent>Step-by-step provenance</Eyebrow>
              <h2 className="mt-3 text-[26px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#222222] sm:text-[34px]">
                The 6-Stage Import Timeline
              </h2>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-[#6a6a6a]">
                Select any stage to inspect the safeguards, official documentation, and timelines.
              </p>
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('custom-import-form');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-2 self-start rounded-full border border-[#dddddd] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#222222] transition-colors hover:border-[#222222] sm:self-auto cursor-pointer"
            >
              <span>Calculate custom import quote</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Stage selector */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {importSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  className={`flex h-24 cursor-pointer flex-col justify-between rounded-[12px] p-3.5 text-left transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#222222] text-white'
                      : 'bg-white text-[#6a6a6a] hover:text-[#222222]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.12em] ${
                        isActive ? 'text-white/55' : 'text-[#9a9a9a]'
                      }`}
                    >
                      Step {step.number}
                    </span>
                    <span
                      className={`text-[10px] font-medium tabular-nums ${
                        isActive ? 'text-white/45' : 'text-[#b0b0b0]'
                      }`}
                    >
                      {step.duration.split(' ')[0]}
                    </span>
                  </div>
                  <span
                    className={`line-clamp-2 text-[12.5px] font-semibold leading-snug ${
                      isActive ? 'text-white' : 'text-[#222222]'
                    }`}
                  >
                    {step.title.split('&')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active stage detail */}
          <div className="space-y-6 rounded-[14px] bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-[#ebebeb] pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1.5">
                <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6a6a6a]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                  Stage {importSteps[activeStep].number} of 06 · {importSteps[activeStep].badge}
                </p>
                <h3 className="text-[22px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#222222] sm:text-[26px]">
                  {importSteps[activeStep].title}
                </h3>
                <p className="text-[12.5px] text-[#6a6a6a]">
                  Standard timeline:{' '}
                  <span className="font-semibold text-[#222222]">{importSteps[activeStep].duration}</span>
                </p>
              </div>

              <div className="flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#f7f7f7] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#222222]">
                <ShieldCheck className="h-4 w-4 text-[#DC2626]" />
                <span>100% verified protocol</span>
              </div>
            </div>

            <p className="max-w-3xl text-[14px] leading-relaxed text-[#222222] sm:text-[15px]">
              {importSteps[activeStep].description}
            </p>

            <div className="space-y-3 pt-1">
              <span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6a6a6a]">
                Key safeguards &amp; actions
              </span>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {importSteps[activeStep].checklist.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#222222] sm:text-[14px]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" strokeWidth={1.8} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Official documentation */}
            <div className="mt-2 flex flex-col justify-between gap-2 rounded-[12px] bg-[#f7f7f7] p-4 text-[12px] sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2">
                <FileCheck2 className="h-4 w-4 shrink-0 text-[#DC2626]" />
                <span className="font-semibold text-[#222222]">Official document issued:</span>
                <span className="text-[#6a6a6a]">{importSteps[activeStep].deliverable}</span>
              </div>
              <span className="text-[11px] text-[#9a9a9a]">Provided to client at handover</span>
            </div>
          </div>
        </div>

        {/* 4 · Transparent cost breakdown */}
        <div className="space-y-8 rounded-[14px] bg-white p-6 text-left sm:p-10">
          <div className="max-w-2xl space-y-2">
            <Eyebrow accent>Tax &amp; duty transparency</Eyebrow>
            <h3 className="text-[24px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#222222] sm:text-[30px]">
              How Kenyan Import Duty &amp; Costs Are Calculated
            </h3>
            <p className="text-[14px] leading-relaxed text-[#6a6a6a]">
              We operate with 100% open accounting. Unlike street brokers who add arbitrary "clearing fees," every Kenyan tax component is derived strictly from KRA published CRSP valuations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                index: '01',
                label: 'Import duty',
                value: '25%',
                note: 'Calculated on the KRA Current Retail Selling Price (CRSP) after legal age depreciation deductions.',
              },
              {
                index: '02',
                label: 'Excise duty',
                value: '20% – 35%',
                note: '20% for engines under 1,500cc; 25% for 1,500cc – 2,500cc; 35% for high-displacement & luxury SUVs.',
              },
              {
                index: '03',
                label: 'Value added tax',
                value: '16% VAT',
                note: 'Applied on Customs Value + Import Duty + Excise Duty per Kenya Revenue Authority tax statutes.',
              },
              {
                index: '04',
                label: 'Levies & NTSA',
                value: 'IDF + RDL',
                note: '3.5% Import Declaration Fee + 2.0% Railway Development Levy + standard NTSA number plate registration.',
              },
            ].map((item) => (
              <div key={item.index} className="space-y-2 rounded-[12px] bg-[#f7f7f7] p-5">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6a6a6a]">
                  {item.index} · {item.label}
                </span>
                <span className="block text-[24px] font-semibold leading-none tracking-[-0.02em] text-[#222222] tabular-nums">
                  {item.value}
                </span>
                <p className="text-[12px] leading-relaxed text-[#6a6a6a]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5 · Buyer document checklist */}
        <div className="space-y-6 rounded-[14px] bg-white p-6 text-left sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Eyebrow>Clearance prerequisites</Eyebrow>
              <h3 className="mt-3 text-[22px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#222222] sm:text-[26px]">
                Documents You Need to Provide
              </h3>
            </div>
            <span className="w-fit rounded-full bg-[#f7f7f7] px-3 py-1 text-[11px] font-semibold text-[#222222]">
              Simple 3-item client checklist
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {[
              {
                title: 'KRA PIN Certificate',
                body: 'Required for Simba / iCMS customs clearance and eCitizen duty payment receipts.',
              },
              {
                title: 'National ID or Passport',
                body: 'Valid government identification for NTSA TIMS motor vehicle registration.',
              },
              {
                title: 'eCitizen TIMS Account',
                body: 'Your personal or company eCitizen profile where the digital logbook is transferred.',
              },
            ].map((doc, i) => (
              <div key={doc.title} className="flex items-start gap-3 rounded-[12px] bg-[#f7f7f7] p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-[#222222] tabular-nums">
                  {i + 1}
                </div>
                <div>
                  <h4 className="text-[13.5px] font-semibold text-[#222222]">{doc.title}</h4>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-[#6a6a6a]">{doc.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6 · Custom import consultation */}
        <div id="custom-import-form" className="space-y-8 rounded-[14px] bg-white p-6 text-left sm:p-10">
          <div className="max-w-2xl space-y-2">
            <Eyebrow accent>Direct auction concierge</Eyebrow>
            <h3 className="text-[26px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#222222] sm:text-[36px]">
              Import Your Dream Japanese Car on Order
            </h3>
            <p className="text-[14px] leading-relaxed text-[#6a6a6a] sm:text-[15px]">
              Tell our Mombasa desk what make, model, year, and trim you desire. We will pull current live Tokyo auction sales data, verify typical winning bid prices, and provide a full landed cost estimate to Port of Mombasa.
            </p>
          </div>

          {inquirySubmitted ? (
            <div className="space-y-3 rounded-[12px] bg-[#f7f7f7] p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#DC2626]" strokeWidth={1.6} />
              <h4 className="text-[20px] font-semibold tracking-[-0.02em] text-[#222222]">
                Import inquiry dispatched successfully
              </h4>
              <p className="mx-auto max-w-lg text-[13.5px] leading-relaxed text-[#6a6a6a]">
                Our Mombasa import desk is reviewing your requirements on WhatsApp right now. We will send matching auction lots and full landed cost sheets within 1 hour.
              </p>
              <button
                onClick={() => setInquirySubmitted(false)}
                className="mt-4 cursor-pointer text-[13px] font-semibold text-[#222222] underline underline-offset-4"
              >
                Submit another vehicle request
              </button>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className={labelClass}>Your full name</label>
                  <input
                    type="text"
                    required
                    value={inquiryData.name}
                    onChange={(e) => setInquiryData({ ...inquiryData, name: e.target.value })}
                    placeholder="e.g. Dr. Samuel Karani"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>WhatsApp phone number</label>
                  <input
                    type="tel"
                    required
                    value={inquiryData.phone}
                    onChange={(e) => setInquiryData({ ...inquiryData, phone: e.target.value })}
                    placeholder="07XX XXX XXX"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div>
                  <label className={labelClass}>Target vehicle model</label>
                  <input
                    type="text"
                    required
                    value={inquiryData.targetCar}
                    onChange={(e) => setInquiryData({ ...inquiryData, targetCar: e.target.value })}
                    placeholder="e.g. Toyota Prado TX / Mazda CX-5"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label className={labelClass}>Target budget (KES delivered)</label>
                  <input
                    type="text"
                    value={inquiryData.maxBudgetKes}
                    onChange={(e) => setInquiryData({ ...inquiryData, maxBudgetKes: e.target.value })}
                    placeholder="e.g. 3,500,000"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div>
                  <label className={labelClass}>Preferred model year</label>
                  <select
                    value={inquiryData.preferredYear}
                    onChange={(e) => setInquiryData({ ...inquiryData, preferredYear: e.target.value })}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="2018 - 2019">2018 – 2019 (Max 8-Year KEBS Rule)</option>
                    <option value="2020 - 2021">2020 – 2021 (Modern Low Mileage)</option>
                    <option value="2022 - 2023">2022 – 2023 (Near-New / Executive)</option>
                    <option value="2024 - 2025">2024 – 2025 (Latest Facelift)</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Drivetrain / fuel</label>
                  <select
                    value={inquiryData.fuelPreference}
                    onChange={(e) => setInquiryData({ ...inquiryData, fuelPreference: e.target.value })}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="Petrol / Hybrid">Hybrid / Self-Charging e:HEV</option>
                    <option value="Petrol Normal">Petrol (Standard ICE)</option>
                    <option value="Diesel Turbo">Diesel Turbo (4WD / SUV)</option>
                    <option value="Full Electric">Full Electric (EV)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Special options or preferences (optional)</label>
                <textarea
                  rows={3}
                  value={inquiryData.notes}
                  onChange={(e) => setInquiryData({ ...inquiryData, notes: e.target.value })}
                  placeholder="e.g. Leather interior, sunroof, 360-degree camera, Pearl White or Black color, under 50,000 km..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="flex flex-col items-center justify-between gap-4 pt-1 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#222222] px-7 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-black active:scale-[0.99] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 fill-white text-white" />
                  <span>Request custom import quote via WhatsApp</span>
                </button>

                <div className="flex items-center gap-2 text-[11.5px] text-[#6a6a6a]">
                  <Clock className="h-3.5 w-3.5 text-[#9a9a9a]" />
                  <span>Showroom desk: Mon – Sat, 8:00 AM – 6:00 PM</span>
                </div>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};
