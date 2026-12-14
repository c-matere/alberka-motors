import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  Compass,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Calendar,
  ShieldCheck
} from 'lucide-react';
import { Vehicle, vehicleDisplayName } from '../data/vehicles';
import { LOCATION_IMAGES, LocationImage } from '../data/location';

interface ShowroomMapHubProps {
  settings?: {
    phone?: string;
    email?: string;
    workingHours?: string;
    whatsappNumber?: string;
  };
  vehicles?: Vehicle[];
  photos?: LocationImage[];
  onOpenWhispers?: () => void;
}

export const ShowroomMapHub: React.FC<ShowroomMapHubProps> = ({
  settings,
  vehicles = [],
  photos,
  onOpenWhispers,
}) => {
  const locationImages = photos && photos.length > 0 ? photos : LOCATION_IMAGES;
  const [testDriveData, setTestDriveData] = useState({
    name: '',
    phone: '',
    carName: vehicles[0]?.name || 'Toyota Harrier',
    timeSlot: 'Morning (9:00 AM – 12:00 PM)',
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleTestDriveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Submit lead to CMS backend
    try {
      fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: testDriveData.name.trim(),
          phone: testDriveData.phone.trim(),
          vehicleName: testDriveData.carName,
          type: 'test-drive',
          notes: `Showroom: Next to Ganjoni Primary School, Mombasa | Preferred Slot: ${testDriveData.timeSlot}`,
        }),
      }).catch((err) => console.warn('Lead capture:', err));
    } catch {}

    // 2. Open WhatsApp confirmation
    const message = encodeURIComponent(
      `Hello Alberka Enterprises,\n\nI would like to schedule a Private Test Drive:\n• Name: ${testDriveData.name}\n• Phone: ${testDriveData.phone}\n• Vehicle: ${testDriveData.carName}\n• Location: Next to Ganjoni Primary School, Mombasa\n• Preferred Slot: ${testDriveData.timeSlot}`
    );
    window.open(`https://wa.me/254790890856?text=${message}`, '_blank');
    setBookingSuccess(true);
  };

  return (
    <section id="about-showroom-location" className="w-full bg-[#f7f7f7] py-16 sm:py-24 px-4 sm:px-8 border-t border-[#ebebeb]">
      <div className="max-w-[1520px] mx-auto space-y-10 text-left">
        
        {/* Section Heading */}
        <div className="space-y-3">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" aria-hidden="true" />
            <span>Where you’ll view &amp; test drive</span>
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#222222] tracking-[-0.04em] leading-[1.05]">
            Visit Our Mombasa Showroom
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#6a6a6a] max-w-2xl leading-[1.75]">
            Experience our curated Japanese fleet in person, inspect units on our workshop hoist, or meet our team directly next to Ganjoni Primary School in Mombasa.
          </p>
        </div>

        {/* Showroom Hub Main Card */}
        <div className="relative bg-white rounded-[20px] p-6 sm:p-8 text-left overflow-hidden space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ebebeb] pb-5">
            <div>
              <div className="inline-flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-semibold text-[#222222] uppercase tracking-[0.14em]">Alberka flagship</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                <span className="text-[11px] text-[#8a8a8a] uppercase tracking-[0.14em]">Mombasa, Kenya</span>
              </div>
              <h3 className="text-[20px] sm:text-[23px] font-semibold text-[#222222] tracking-[-0.02em]">Main Showroom &amp; Inspection Bay</h3>
            </div>
            <span className="text-[11px] bg-[#f7f7f7] text-[#6a6a6a] px-3 py-1 rounded-full font-medium self-start sm:self-center">
              Est. 2008 · Direct importer
            </span>
          </div>

          {/* Address Highlight */}
          <div className="p-4 sm:p-5 bg-[#f7f7f7] rounded-[14px] flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-full bg-white text-[#222222] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#DC2626]" />
            </div>
            <div>
              <span className="text-[10.5px] font-semibold text-[#8a8a8a] uppercase tracking-[0.14em] block mb-0.5">Physical address</span>
              <p className="text-[15px] sm:text-[16px] font-semibold text-[#222222] leading-snug">
                Next to Ganjoni Primary School, Archbishop Makarios Rd, Mombasa, Kenya
              </p>
              <p className="text-[12.5px] text-[#6a6a6a] mt-1 leading-relaxed">
                Customer parking &amp; executive handover bay on site. Direct access from port gates.
              </p>
            </div>
          </div>

          {/* Contact & Hours 3-Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1 text-xs sm:text-sm">
            <div className="p-4 bg-[#f7f7f7] rounded-[12px] space-y-1">
              <div className="flex items-center gap-2 text-[#8a8a8a] text-[10.5px] uppercase tracking-[0.14em] font-semibold">
                <Phone className="w-3.5 h-3.5 text-[#222222]" />
                <span>Enquiry helpline</span>
              </div>
              <a href={`tel:${(settings?.phone || '+254 790 890856').replace(/\s+/g, '')}`} className="text-[15px] font-semibold text-[#222222] hover:underline block transition-colors tabular-nums">
                {settings?.phone || '+254 790 890856'}
              </a>
              <span className="text-[11px] text-[#8a8a8a] block">WhatsApp &amp; calls 24/7</span>
            </div>

            <div className="p-4 bg-[#f7f7f7] rounded-[12px] space-y-1">
              <div className="flex items-center gap-2 text-[#8a8a8a] text-[10.5px] uppercase tracking-[0.14em] font-semibold">
                <Mail className="w-3.5 h-3.5 text-[#222222]" />
                <span>Email inquiries</span>
              </div>
              <a href={`mailto:${settings?.email || 'info@alberka.co.ke'}`} className="text-[13.5px] font-semibold text-[#222222] hover:underline block truncate transition-colors">
                {settings?.email || 'info@alberka.co.ke'}
              </a>
              <span className="text-[11px] text-[#8a8a8a] block">Direct import &amp; showroom enquiries</span>
            </div>

            <div className="p-4 bg-[#f7f7f7] rounded-[12px] space-y-1">
              <div className="flex items-center gap-2 text-[#8a8a8a] text-[10.5px] uppercase tracking-[0.14em] font-semibold">
                <Clock className="w-3.5 h-3.5 text-[#222222]" />
                <span>Operating hours</span>
              </div>
              <span className="text-[13px] font-semibold text-[#222222] block">
                {settings?.workingHours || 'Mon – Sat: 8:00 AM – 6:00 PM'}
              </span>
              <span className="text-[11px] text-[#8a8a8a] block">Sundays by appointment</span>
            </div>
          </div>

          {/* Interactive Google Maps Frame with Floating Pin Capsule */}
          <div className="pt-1">
            <div className="w-full h-80 sm:h-[420px] rounded-[16px] overflow-hidden relative bg-[#f0f0f0]">
              <div className="absolute top-3.5 left-3.5 z-10 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full shadow-md flex items-center gap-2 text-xs font-medium text-[#222222] pointer-events-none">
                <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>Next to Ganjoni Primary School, Mombasa</span>
              </div>
              <iframe
                src="https://maps.google.com/maps?q=-4.064257,39.663731+(Alberka+Enterprises+Limited)&t=k&z=19&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Alberka Enterprises Limited Showroom Location"
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Real showroom photography — appears once images are added to src/data/location.ts */}
          {locationImages.length > 0 && (
            <div className="pt-2 space-y-3">
              <span className="text-[11px] font-semibold text-[#6a6a6a] uppercase tracking-wider block">
                INSIDE THE YARD
              </span>
              <div className="showroom-gallery overflow-hidden">
                <div className="showroom-gallery-track flex w-max">
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      className="flex shrink-0 gap-3 pr-3"
                      aria-hidden={copy === 1 ? true : undefined}
                    >
                      {locationImages.map((image) => (
                        <figure
                          key={`${copy}-${image.src}`}
                          className="group relative w-56 shrink-0 overflow-hidden rounded-[12px] bg-[#f0f0f0] sm:w-72"
                        >
                          <img
                            src={image.src}
                            alt={image.alt || image.caption}
                            loading="lazy"
                            className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-48"
                          />
                          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-2 text-[11px] font-medium text-white">
                            {image.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Directions & Action Bar */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#ebebeb]">
            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <a
                href="https://maps.app.goo.gl/ALv491SA67CFww1f7"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#f7f7f7] hover:bg-[#ebebeb] text-[#222222] font-semibold py-2.5 px-4 rounded-full text-[12.5px] inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#222222]" />
                <span>Get Directions</span>
              </a>
              <a
                href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=-4.064257,39.663731"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#f7f7f7] hover:bg-[#ebebeb] text-[#222222] font-semibold py-2.5 px-4 rounded-full text-[12.5px] inline-flex items-center gap-2 cursor-pointer transition-colors"
                title="Launch Street View on Google Maps"
              >
                <Compass className="w-3.5 h-3.5 text-[#6a6a6a]" />
                <span>Street View 360°</span>
              </a>
            </div>
            <a
              href={`https://wa.me/${settings?.whatsappNumber || '254790890856'}?text=${encodeURIComponent('Hello Alberka Enterprises, I would like directions to visit your showroom next to Ganjoni Primary School, Mombasa.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#222222] hover:bg-black text-white font-semibold py-2.5 px-5 text-[12.5px] sm:text-[13px] rounded-full transition-colors inline-flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4 text-white fill-white" />
              <span>WhatsApp Showroom Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Test Drive Reservation Form */}
        <div id="test-drive-booking" className="relative bg-white p-6 sm:p-8 rounded-[20px] space-y-6 text-left scroll-mt-24">
          <div className="max-w-xl space-y-2">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" aria-hidden="true" />
              <span>VIP reservation</span>
            </p>
            <h3 className="text-[20px] sm:text-[23px] font-semibold text-[#222222] tracking-[-0.02em]">Schedule a Private Test Drive</h3>
            <p className="text-[13px] sm:text-[13.5px] text-[#6a6a6a] leading-relaxed">
              Book a test drive at our showroom next to Ganjoni Primary School. We ensure the car is sanitized, fueled, and staged on our hoist for your arrival.
            </p>
          </div>

          {bookingSuccess ? (
            <div className="bg-[#f7f7f7] p-8 text-center text-[#222222] space-y-2 rounded-[14px]">
              <CheckCircle2 className="w-10 h-10 mx-auto mb-2 text-[#DC2626]" />
              <h4 className="text-lg font-semibold">Appointment Confirmed</h4>
              <p className="text-[13px] sm:text-[13.5px] text-[#6a6a6a]">Our showroom concierge is connecting with you on WhatsApp right now to confirm your schedule.</p>
            </div>
          ) : (
            <form onSubmit={handleTestDriveSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-[12px] font-medium text-[#222222] block mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    value={testDriveData.name}
                    onChange={(e) => setTestDriveData({ ...testDriveData, name: e.target.value })}
                    placeholder="e.g. David Mwangi"
                    className="w-full rounded-[10px] bg-[#f7f7f7] px-4 py-2.5 text-[14px] text-[#222222] placeholder:text-[#a0a0a0] transition-colors focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#222222]"
                  />
                </div>

                <div>
                  <label className="text-[12px] font-medium text-[#222222] block mb-1.5">Phone (WhatsApp)</label>
                  <input
                    type="tel"
                    required
                    value={testDriveData.phone}
                    onChange={(e) => setTestDriveData({ ...testDriveData, phone: e.target.value })}
                    placeholder="07XX XXX XXX"
                    className="w-full rounded-[10px] bg-[#f7f7f7] px-4 py-2.5 text-[14px] tabular-nums text-[#222222] placeholder:text-[#a0a0a0] transition-colors focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#222222]"
                  />
                </div>

                <div>
                  <label className="text-[12px] font-medium text-[#222222] block mb-1.5">Showroom Location</label>
                  <div className="w-full rounded-[10px] bg-[#f7f7f7] px-4 py-2.5 text-[14px] font-medium text-[#222222]">
                    Next to Ganjoni Primary School, Mombasa
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-medium text-[#222222] block mb-1.5">Vehicle to Inspect</label>
                  <select
                    value={testDriveData.carName}
                    onChange={(e) => setTestDriveData({ ...testDriveData, carName: e.target.value })}
                    className="w-full rounded-[10px] bg-[#f7f7f7] px-4 py-2.5 text-[14px] font-medium text-[#222222] transition-colors focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#222222] cursor-pointer"
                  >
                    {vehicles.length > 0 ? (
                      vehicles.map((v) => (
                        <option key={v.id} value={v.name}>
                          {vehicleDisplayName(v.year, v.name)} · KES {(v.priceKes / 1000000).toFixed(2)}M
                        </option>
                      ))
                    ) : (
                      <>
                        <option>Toyota Harrier 2020</option>
                        <option>Volvo XC40 R-Design</option>
                        <option>Subaru XV 2.0i-L</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="text-[12px] font-medium text-[#222222] block mb-1.5">Preferred Timing</label>
                  <select
                    value={testDriveData.timeSlot}
                    onChange={(e) => setTestDriveData({ ...testDriveData, timeSlot: e.target.value })}
                    className="w-full rounded-[10px] bg-[#f7f7f7] px-4 py-2.5 text-[14px] font-medium text-[#222222] transition-colors focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#222222] cursor-pointer"
                  >
                    <option>Morning (9:00 AM – 12:00 PM)</option>
                    <option>Afternoon (1:00 PM – 4:00 PM)</option>
                    <option>Late Afternoon (4:00 PM – 6:00 PM)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <span className="text-[12px] text-[#8a8a8a]">
                  Free mechanical overview on hoist · Zero obligation · Instant WhatsApp confirmation
                </span>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#222222] hover:bg-black text-white font-semibold py-3 px-6 rounded-full transition-colors active:scale-[0.99] cursor-pointer text-[13px] inline-flex items-center justify-center gap-2"
                >
                  <span>Confirm Test Drive Booking</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};
