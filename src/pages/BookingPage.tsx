import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import type { BrandId } from '../types';
import { buildBookingLink } from '../data/seedData';

const BRAND_OPTIONS: { id: BrandId; name: string; subtitle: string }[] = [
  {
    id: 'beauty-atelier',
    name: 'The Beauty Atelier',
    subtitle: 'Makeup artistry, brows, lashes & skin prep',
  },
  {
    id: 'strands-n-style',
    name: 'Strands & Style',
    subtitle: 'Bespoke hair care, styling, wigs & treatments',
  },
];

const TIME_SLOTS = [
  '9:00 AM',
  '10:30 AM',
  '12:00 PM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
];

export default function BookingPage() {
  const { categories, services, whatsappNumber, bankDetails, fetchAllData, addBooking } = useAppStore();

  const [brandId, setBrandId] = useState<BrandId>('beauty-atelier');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [receiptFile, setReceiptFile] = useState<File | undefined>(undefined);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const brandCategories = useMemo(
    () => categories.filter((c) => c.brandId === brandId),
    [categories, brandId]
  );

  const brandServices = useMemo(
    () => services.filter((s) => s.brandId === brandId),
    [services, brandId]
  );

  const selectedService = useMemo(
    () => brandServices.find((s) => s.id === selectedServiceId) ?? brandServices[0],
    [brandServices, selectedServiceId]
  );

  const handleBrandChange = (id: BrandId) => {
    setBrandId(id);
    setSelectedServiceId('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !date) return;
    setSubmitting(true);
    await addBooking(
      {
        brandId,
        serviceName: selectedService?.name ?? 'General Appointment',
        date,
        timeSlot,
        clientName: clientName.trim(),
        clientPhone: clientPhone.trim(),
        notes: notes.trim() || undefined,
      },
      receiptFile
    );
    setSubmitting(false);
    setSubmitted(true);
  };

  const selectedBrandName =
    BRAND_OPTIONS.find((b) => b.id === brandId)?.name ?? 'Tba.ng';

  const whatsappUrl = buildBookingLink(
    selectedBrandName,
    selectedService?.name
  );

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-[#FDF0F6] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#EC56A0]/50 bg-[#F9DCEB] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#EC56A0]">
            <Sparkles className="h-3.5 w-3.5" />
            Reservations
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#2E232A] sm:text-5xl">
            Book Your Appointment
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#6E5463]">
            Select your preferred studio, service, and time. We will confirm your
            session promptly.
          </p>
          {whatsappNumber && (
            <p className="mt-2 text-xs font-medium text-[#EC56A0]">
              Studio Phone / WhatsApp: +{whatsappNumber}
            </p>
          )}
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-10 rounded-3xl border border-[#EC56A0]/40 bg-white p-8 text-center shadow-sm sm:p-10"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F9DCEB] text-[#EC56A0]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h2 className="mt-5 font-serif text-2xl font-semibold text-[#2E232A]">
              Booking Request Received
            </h2>
            <p className="mt-2 text-sm text-[#6E5463]">
              Thank you, <span className="font-medium text-[#2E232A]">{clientName}</span>.
              Here is a summary of your request:
            </p>

            <div className="mx-auto mt-6 max-w-md space-y-2.5 rounded-2xl border border-[#F2A7CA]/25 bg-[#FDF0F6] p-5 text-left text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#6E5463]">Studio</span>
                <span className="font-medium text-[#2E232A]">{selectedBrandName}</span>
              </div>
              {selectedService && (
                <div className="flex justify-between gap-4">
                  <span className="text-[#6E5463]">Service</span>
                  <span className="font-medium text-[#2E232A]">
                    {selectedService.name}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <span className="text-[#6E5463]">Date &amp; Time</span>
                <span className="font-medium text-[#2E232A]">
                  {date} at {timeSlot}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6E5463]">Phone</span>
                <span className="font-medium text-[#2E232A]">{clientPhone}</span>
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#EC56A0] bg-[#2E232A] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#FDF0F6] transition-colors hover:bg-[#EC56A0]"
              >
                Confirm via WhatsApp
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setNotes('');
                }}
                className="rounded-full border border-[#F2A7CA]/40 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#6E5463] transition-colors hover:border-[#EC56A0] hover:text-[#2E232A]"
              >
                Book Another
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            onSubmit={handleSubmit}
            className="mt-10 space-y-8 rounded-3xl border border-[#F2A7CA]/25 bg-white p-6 shadow-sm sm:p-10"
          >
            {/* Step 1: Studio */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]">
                1. Choose Studio
              </label>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {BRAND_OPTIONS.map((brand) => {
                  const active = brandId === brand.id;
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() => handleBrandChange(brand.id)}
                      className={`rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-[#EC56A0] bg-[#FDF0F6] shadow-sm'
                          : 'border-[#F2A7CA]/25 bg-white hover:border-[#EC56A0]'
                      }`}
                    >
                      <div className="font-serif text-lg font-semibold text-[#2E232A]">
                        {brand.name}
                      </div>
                      <div className="mt-1 text-xs text-[#6E5463]">
                        {brand.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Service */}
            <div>
              <label
                htmlFor="booking-service"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]"
              >
                2. Select Service
              </label>
              <select
                id="booking-service"
                value={selectedService?.id ?? ''}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="mt-3 w-full rounded-xl border border-[#F2A7CA]/35 bg-[#FDF0F6] px-4 py-3 text-sm text-[#2E232A] outline-none transition-colors focus:border-[#EC56A0]"
              >
                {brandCategories.map((cat) => {
                  const catServices = brandServices.filter(
                    (s) => s.categoryId === cat.id
                  );
                  if (catServices.length === 0) return null;
                  return (
                    <optgroup key={cat.id} label={cat.name}>
                      {catServices.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.name}
                          {srv.priceRange ? ` — ${srv.priceRange}` : ''}
                          {srv.duration ? ` (${srv.duration})` : ''}
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
                {brandServices
                  .filter(
                    (s) => !brandCategories.some((c) => c.id === s.categoryId)
                  )
                  .map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.name}
                      {srv.priceRange ? ` — ${srv.priceRange}` : ''}
                    </option>
                  ))}
              </select>
              {selectedService?.description && (
                <p className="mt-2 text-xs text-[#6E5463]">
                  {selectedService.description}
                </p>
              )}
            </div>

            {/* Step 3: Date & Time */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-date"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  3. Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={todayStr}
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-3 w-full rounded-xl border border-[#F2A7CA]/35 bg-[#FDF0F6] px-4 py-3 text-sm text-[#2E232A] outline-none transition-colors focus:border-[#EC56A0]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]">
                  <Clock className="h-3.5 w-3.5" />
                  Preferred Time
                </label>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-xl border px-2 py-2.5 text-xs font-medium transition-colors ${
                        timeSlot === slot
                          ? 'border-[#EC56A0] bg-[#EC56A0] text-[#FDF0F6]'
                          : 'border-[#F2A7CA]/35 bg-[#FDF0F6] text-[#2E232A] hover:border-[#EC56A0]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Client Details */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]"
                >
                  Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  placeholder="Adaobi Okafor"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="mt-2.5 w-full rounded-xl border border-[#F2A7CA]/35 bg-[#FDF0F6] px-4 py-3 text-sm text-[#2E232A] outline-none transition-colors focus:border-[#EC56A0]"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-phone"
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  placeholder="+234 800 000 0000"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="mt-2.5 w-full rounded-xl border border-[#F2A7CA]/35 bg-[#FDF0F6] px-4 py-3 text-sm text-[#2E232A] outline-none transition-colors focus:border-[#EC56A0]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]"
              >
                Notes (Optional)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                placeholder="Any preferences, inspiration, or special requests..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-2.5 w-full rounded-xl border border-[#F2A7CA]/35 bg-[#FDF0F6] px-4 py-3 text-sm text-[#2E232A] outline-none transition-colors focus:border-[#EC56A0]"
              />
            </div>

            <div className="rounded-2xl border border-[#F2A7CA]/40 bg-[#FDF0F6] p-4">
              <label
                htmlFor="booking-receipt"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]"
              >
                Payment Receipt (Optional)
              </label>
              <p className="mt-1 text-xs text-[#6E5463]">
                <strong>Note:</strong> Uploading a payment receipt is completely
                optional. You can pay after your service at the studio.
              </p>
              {bankDetails && (
                <div className="mt-2.5 rounded-xl border border-[#EC56A0]/30 bg-white px-3.5 py-2.5 text-xs text-[#2E232A]">
                  <span className="font-semibold text-[#EC56A0]">Account Details: </span>
                  <span>{bankDetails}</span>
                </div>
              )}
              <input
                id="booking-receipt"
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => setReceiptFile(e.target.files?.[0])}
                className="mt-3 w-full rounded-xl border border-[#F2A7CA]/40 bg-white px-3 py-2 text-xs text-[#6E5463] file:mr-3 file:rounded-full file:border-0 file:bg-[#2E232A] file:px-3 file:py-1 file:text-[11px] file:text-white"
              />
              {receiptFile && (
                <p className="mt-1.5 text-[11px] text-[#EC56A0]">
                  Selected: {receiptFile.name}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full border border-[#EC56A0] bg-[#2E232A] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FDF0F6] transition-all hover:bg-[#EC56A0] hover:shadow-md disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Request Appointment'}
            </button>
          </motion.form>
        )}
      </div>
    </div>
  );
}

