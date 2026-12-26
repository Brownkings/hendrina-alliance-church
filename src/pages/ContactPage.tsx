import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { CHURCH_CONTACT } from '../data/initialData';
import { RevealCard } from '../components/ui/RevealCard';
import { DrawnInput, ResizingTextarea } from '../components/ui/FormFields';
import { DirectionalButton } from '../components/ui/DirectionalButton';
import { SwellingRing } from '../components/ui/SwellingRing';
import { SuccessPulse } from '../components/ui/SuccessPulse';

// Hick's Law: 4 focused inquiry subjects
const SUBJECTS = [
  { id: 'general', label: 'General Inquiry' },
  { id: 'prayer', label: 'Prayer Request' },
  { id: 'visit', label: 'Planning a Visit' },
  { id: 'support', label: 'Ministry & Counseling' }
];

export const ContactPage: React.FC = () => {
  const { submitContactMessage } = useChurch();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: 'general',
    message: '',
    newsletter: false,
    privacy: false
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContactMessage({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      subject: form.subject,
      message: form.message,
      newsletter: form.newsletter
    });
    setSent(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-alliance-poly text-white py-16 sm:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">Contact Us</h1>
          <p className="text-alliance-100 text-lg font-normal">
            We'd love to hear from you. Get in touch with our church family
          </p>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="py-16 bg-cream-50 border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 focus-stage">
            <RevealCard delayMs={0} className="focus-stage-item">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft text-center space-y-2">
                <SwellingRing color="alliance" mode="hover" rounded="xl" className="mx-auto mb-3">
                  <div className="w-12 h-12 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                </SwellingRing>
                <h3 className="text-lg font-bold text-alliance-900">Visit Us</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {CHURCH_CONTACT.street}
                  <br />
                  {CHURCH_CONTACT.town}
                  <br />
                  {CHURCH_CONTACT.area}
                </p>
                <a
                  href="#map"
                  className="mt-2 min-h-[40px] px-4 py-2 rounded-lg bg-alliance-50 hover:bg-alliance-100 text-xs font-semibold text-alliance-700 inline-flex items-center justify-center transition-colors"
                >
                  View on Map
                </a>
              </div>
            </RevealCard>

            <RevealCard delayMs={60} className="focus-stage-item">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft text-center space-y-2">
                <SwellingRing color="alliance" mode="hover" rounded="xl" className="mx-auto mb-3">
                  <div className="w-12 h-12 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                </SwellingRing>
                <h3 className="text-lg font-bold text-alliance-900">Call Us</h3>
                <p className="text-slate-600 text-sm">
                  Church Office:
                  <br />
                  {CHURCH_CONTACT.phone}
                </p>
                <p className="text-slate-600 text-sm">
                  Pastor's Cell:
                  <br />
                  {CHURCH_CONTACT.pastorCell}
                </p>
                <a
                  href={`tel:${CHURCH_CONTACT.phone.replace(/[^+\d]/g, '')}`}
                  className="mt-2 min-h-[40px] px-4 py-2 rounded-lg bg-alliance-50 hover:bg-alliance-100 text-xs font-semibold text-alliance-700 inline-flex items-center justify-center transition-colors"
                >
                  Call Now
                </a>
              </div>
            </RevealCard>

            <RevealCard delayMs={120} className="focus-stage-item">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft text-center space-y-2">
                <SwellingRing color="alliance" mode="hover" rounded="xl" className="mx-auto mb-3">
                  <div className="w-12 h-12 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                </SwellingRing>
                <h3 className="text-lg font-bold text-alliance-900">Email Us</h3>
                <p className="text-slate-600 text-sm">
                  General Inquiries:
                  <br />
                  {CHURCH_CONTACT.email}
                </p>
                <p className="text-slate-600 text-sm">
                  Pastor:
                  <br />
                  {CHURCH_CONTACT.pastorEmail}
                </p>
                <a
                  href={`mailto:${CHURCH_CONTACT.email}`}
                  className="mt-2 min-h-[40px] px-4 py-2 rounded-lg bg-alliance-50 hover:bg-alliance-100 text-xs font-semibold text-alliance-700 inline-flex items-center justify-center transition-colors"
                >
                  Send Email
                </a>
              </div>
            </RevealCard>

            <RevealCard delayMs={180} className="focus-stage-item">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft text-center space-y-2">
                <SwellingRing color="alliance" mode="hover" rounded="xl" className="mx-auto mb-3">
                  <div className="w-12 h-12 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                </SwellingRing>
                <h3 className="text-lg font-bold text-alliance-900">Office Hours</h3>
                <p className="text-slate-600 text-sm">
                  Monday - Friday:
                  <br />
                  9:00 AM - 4:00 PM
                </p>
                <p className="text-slate-600 text-sm">
                  Saturday - Sunday:
                  <br />
                  By Appointment
                </p>
                <span className="inline-block text-xs font-semibold text-slate-500 pt-1">
                  Call to Schedule
                </span>
              </div>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* Contact Form (Drawn Focus Line + Resizing Field + Color-on-Select Subject Chips) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <RevealCard className="lg:col-span-5 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">Send Us a Message</h2>
              <p className="text-slate-600 text-base leading-relaxed max-w-[55ch]">
                Have a question, prayer request, or just want to say hello? Fill out the form and we'll get back to you as soon as possible.
              </p>
              <div className="space-y-3 text-sm text-slate-700 pt-2">
                <div className="p-4 rounded-xl bg-cream-50 border border-cream-200">
                  <strong className="text-alliance-900">Response Time:</strong> We typically respond within 24 hours during business days.
                </div>
                <div className="p-4 rounded-xl bg-cream-50 border border-cream-200">
                  <strong className="text-alliance-900">Prayer Requests:</strong> Selecting "Prayer Request" routes your message confidentially to our pastoral prayer queue.
                </div>
                <div className="p-4 rounded-xl bg-cream-50 border border-cream-200">
                  <strong className="text-alliance-900">Emergency:</strong> For pastoral emergencies, call our pastor directly at {CHURCH_CONTACT.pastorCell}.
                </div>
              </div>
            </RevealCard>

            <RevealCard delayMs={120} className="lg:col-span-7">
              <div className="bg-cream-50 rounded-2xl p-8 border border-cream-200">
                {sent ? (
                  <div className="text-center py-10 space-y-3">
                    <SuccessPulse active={sent} tone="emerald" rounded="full">
                      <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                        <CheckCircle className="w-10 h-10 text-emerald-600" />
                      </div>
                    </SuccessPulse>
                    <h3 className="text-2xl font-bold text-alliance-900">Message Sent!</h3>
                    <p className="text-slate-600 text-sm max-w-sm mx-auto">
                      Thank you, {form.firstName}. Our church office has received your message
                      {form.subject === 'prayer' ? ' and added your prayer request to the pastoral queue.' : '.'}
                    </p>
                    <p className="text-xs italic text-slate-400">
                      "The Lord is near to all who call on Him." — Psalm 145:18
                    </p>
                    <DirectionalButton
                      variant="alliance"
                      size="md"
                      onClick={() => {
                        setSent(false);
                        setForm({
                          firstName: '',
                          lastName: '',
                          email: '',
                          phone: '',
                          subject: 'general',
                          message: '',
                          newsletter: false,
                          privacy: false
                        });
                      }}
                    >
                      Send Another Message
                    </DirectionalButton>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <DrawnInput
                        id="c-fname"
                        label="First Name *"
                        required
                        value={form.firstName}
                        onChange={e => setForm({ ...form, firstName: e.target.value })}
                      />
                      <DrawnInput
                        id="c-lname"
                        label="Last Name *"
                        required
                        value={form.lastName}
                        onChange={e => setForm({ ...form, lastName: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <DrawnInput
                        id="c-email"
                        label="Email Address *"
                        type="email"
                        required
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                      />
                      <DrawnInput
                        id="c-phone"
                        label="Phone Number (Optional)"
                        type="tel"
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-slate-700 mb-2">
                        Subject *
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {SUBJECTS.map(subj => (
                          <button
                            key={subj.id}
                            type="button"
                            onClick={() => setForm({ ...form, subject: subj.id })}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                              form.subject === subj.id
                                ? subj.id === 'prayer'
                                  ? 'bg-[#b91c1c] border-[#b91c1c] text-white shadow-sm'
                                  : 'bg-alliance-600 border-alliance-600 text-white shadow-sm'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-alliance-300'
                            }`}
                          >
                            {subj.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <ResizingTextarea
                      id="c-message"
                      label="Message *"
                      required
                      minRows={4}
                      placeholder="Please share your message, question, or prayer request here..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                    />

                    <div className="space-y-2 text-xs text-slate-600">
                      <label className="flex items-start gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.newsletter}
                          onChange={e => setForm({ ...form, newsletter: e.target.checked })}
                          className="mt-0.5 rounded border-slate-300 text-alliance-600 focus:ring-alliance-500"
                        />
                        <span>I would like to receive updates about church events and activities.</span>
                      </label>
                      <label className="flex items-start gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          checked={form.privacy}
                          onChange={e => setForm({ ...form, privacy: e.target.checked })}
                          className="mt-0.5 rounded border-slate-300 text-alliance-600 focus:ring-alliance-500"
                        />
                        <span>I agree that my information will be used only for church communication purposes. *</span>
                      </label>
                    </div>

                    <DirectionalButton type="submit" variant="alliance" size="md">
                      Send Message
                    </DirectionalButton>
                  </form>
                )}
              </div>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-t border-cream-200" id="map">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Find Us
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6 text-sm text-slate-700">
              <div>
                <h3 className="text-lg font-bold text-alliance-900 mb-2">Parking Information</h3>
                <ul className="space-y-1.5 list-disc list-inside text-slate-600">
                  <li>Free parking available in our church lot</li>
                  <li>Additional street parking nearby</li>
                  <li>Accessible parking spaces near the main entrance</li>
                  <li>Security available during services</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-alliance-900 mb-2">Accessibility</h3>
                <ul className="space-y-1.5 list-disc list-inside text-slate-600">
                  <li>Wheelchair accessible entrance</li>
                  <li>Accessible restrooms available</li>
                  <li>Reserved seating for wheelchairs</li>
                  <li>Hearing assistance devices available</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden shadow-card border border-slate-200 bg-white">
                <iframe
                  title="Hendrina Alliance Church Location"
                  src={CHURCH_CONTACT.mapEmbedUrl}
                  width="100%"
                  height="420"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pastoral Emergency Line with Swelling Ring */}
      <section className="py-12 bg-crimson-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <SwellingRing color="white" mode="always" rounded="2xl">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0">
                <Phone className="w-7 h-7 text-white" />
              </div>
            </SwellingRing>
            <div>
              <h3 className="text-xl font-bold">Pastoral Emergency Line</h3>
              <p className="text-crimson-100 text-sm">
                For pastoral emergencies outside regular office hours, please call our pastor directly.
              </p>
            </div>
          </div>
          <a
            href={`tel:${CHURCH_CONTACT.pastorCell.replace(/[^+\d]/g, '')}`}
            className="px-6 py-3 rounded-xl bg-white text-crimson-700 font-bold text-base hover:bg-crimson-50 transition-colors whitespace-nowrap shadow-md"
          >
            {CHURCH_CONTACT.pastorCell}
          </a>
        </div>
      </section>
    </div>
  );
};
