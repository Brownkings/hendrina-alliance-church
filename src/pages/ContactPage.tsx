import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { CHURCH_CONTACT } from '../data/initialData';

export const ContactPage: React.FC = () => {
  const { submitContactMessage } = useChurch();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-alliance-900">Visit Us</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {CHURCH_CONTACT.street}
                <br />
                {CHURCH_CONTACT.town}
                <br />
                {CHURCH_CONTACT.area}
              </p>
              <a href="#map" className="inline-block text-xs font-semibold text-alliance-600 hover:underline pt-1">
                View on Map
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center mx-auto mb-3">
                <Phone className="w-6 h-6" />
              </div>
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
                className="inline-block text-xs font-semibold text-alliance-600 hover:underline pt-1"
              >
                Call Now
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6" />
              </div>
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
                className="inline-block text-xs font-semibold text-alliance-600 hover:underline pt-1"
              >
                Send Email
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6" />
              </div>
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
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">Send Us a Message</h2>
              <p className="text-slate-600 text-base leading-relaxed">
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
            </div>

            <div className="lg:col-span-7">
              <div className="bg-cream-50 rounded-2xl p-8 border border-cream-200">
                {sent ? (
                  <div className="text-center py-10 space-y-3">
                    <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                    <h3 className="text-2xl font-bold text-alliance-900">Message Sent!</h3>
                    <p className="text-slate-600 text-sm max-w-sm mx-auto">
                      Thank you, {form.firstName}. Our church office has received your message
                      {form.subject === 'prayer' ? ' and added your prayer request to the pastoral queue.' : '.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setForm({
                          firstName: '',
                          lastName: '',
                          email: '',
                          phone: '',
                          subject: '',
                          message: '',
                          newsletter: false,
                          privacy: false
                        });
                      }}
                      className="mt-2 px-6 py-2.5 rounded-xl bg-alliance-600 text-white text-sm font-semibold hover:bg-alliance-700"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          First Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.firstName}
                          onChange={e => setForm({ ...form, firstName: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.lastName}
                          onChange={e => setForm({ ...form, lastName: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={e => setForm({ ...form, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={e => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Subject *
                      </label>
                      <select
                        required
                        value={form.subject}
                        onChange={e => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                      >
                        <option value="">Please select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="prayer">Prayer Request</option>
                        <option value="visit">Planning a Visit</option>
                        <option value="ministry">Ministry Information</option>
                        <option value="event">Event Information</option>
                        <option value="support">Support / Counseling</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Please share your message, question, or prayer request here..."
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                      />
                    </div>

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

                    <button
                      type="submit"
                      className="px-8 py-3 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm shadow-sm transition-colors"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Real Google Maps Embed from Old Site) */}
      <section className="py-20 bg-cream-50 border-t border-cream-200" id="map">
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

      {/* Pastoral Emergency Line */}
      <section className="py-12 bg-crimson-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Pastoral Emergency Line</h3>
              <p className="text-crimson-100 text-sm">
                For pastoral emergencies outside regular office hours, please call our pastor directly.
              </p>
            </div>
          </div>
          <a
            href={`tel:${CHURCH_CONTACT.pastorCell.replace(/[^+\d]/g, '')}`}
            className="px-6 py-3 rounded-xl bg-white text-crimson-700 font-bold text-base hover:bg-crimson-50 transition-colors whitespace-nowrap"
          >
            {CHURCH_CONTACT.pastorCell}
          </a>
        </div>
      </section>
    </div>
  );
};
