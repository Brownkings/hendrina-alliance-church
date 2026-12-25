import React, { useState } from 'react';
import { User, Layers, Sparkles, CheckCircle, Check } from 'lucide-react';
import { useChurch } from '../context/ChurchContext';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const { getImageBySlot, openGive, openPrayer } = useChurch();
  const communityImage = getImageBySlot('Community Fellowship', '/images/community-fellowship.jpg');

  const [visitForm, setVisitForm] = useState({
    name: '',
    email: '',
    service: '9am',
    children: '0',
    questions: ''
  });
  const [visitSubmitted, setVisitSubmitted] = useState(false);

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-alliance-poly text-white py-16 sm:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Worship Services
          </h1>
          <p className="text-alliance-100 text-lg font-normal">
            Join us as we gather to worship, learn, and grow together in faith
          </p>
        </div>
      </section>

      {/* Service Schedule */}
      <section className="py-20 bg-cream-50 border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Service Schedule
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                day: 'Sunday',
                time: '9:00 AM',
                title: 'Morning Worship',
                desc: 'Our early morning service features traditional worship, expository preaching, and communion on the first Sunday of each month.',
                items: [
                  'Traditional hymns and worship songs',
                  'Biblical teaching and preaching',
                  'Prayer and fellowship time',
                  "Children's ministry available"
                ]
              },
              {
                day: 'Sunday',
                time: '11:00 AM',
                title: 'Contemporary Worship',
                desc: 'Our late morning service features contemporary worship music, practical Bible teaching, and a welcoming atmosphere for all ages.',
                items: [
                  'Contemporary worship music',
                  'Life-applicable Bible teaching',
                  "Youth and children's programs",
                  'Coffee and fellowship after service'
                ]
              },
              {
                day: 'Wednesday',
                time: '7:00 PM',
                title: 'Midweek Bible Study',
                desc: "Join us for an in-depth study of God's Word, prayer time, and fellowship in a more intimate setting.",
                items: [
                  'Interactive Bible study',
                  'Prayer requests and intercession',
                  'Small group discussions',
                  'Refreshments provided'
                ]
              }
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/70 shadow-soft hover:shadow-card transition-all flex flex-col"
              >
                <div className="bg-alliance-600 text-white px-6 py-5 text-center">
                  <span className="text-xs font-semibold uppercase tracking-widest text-alliance-200 block">
                    {service.day}
                  </span>
                  <span className="text-3xl font-bold mt-1 block">{service.time}</span>
                </div>
                <div className="p-7 flex-1 space-y-4">
                  <h3 className="text-xl font-bold text-alliance-900">{service.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
                  <ul className="space-y-2 pt-2">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-alliance-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">What to Expect</h2>
              <div className="space-y-5">
                {[
                  {
                    title: 'A Warm Welcome',
                    text: "Our greeters will welcome you at the door and help you find a seat. Don't worry about not knowing anyone - we're excited to meet you!"
                  },
                  {
                    title: 'Casual Atmosphere',
                    text: "Come as you are! You'll see people in everything from jeans to suits. We care more about your heart than your attire."
                  },
                  {
                    title: 'Meaningful Worship',
                    text: 'Our worship is designed to help you connect with God through music, prayer, and the teaching of His Word.'
                  },
                  {
                    title: 'Care for Children',
                    text: 'We have nursery care for infants and toddlers, plus engaging programs for children and youth during our services.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="border-l-4 border-alliance-600 pl-4">
                    <h3 className="text-lg font-bold text-alliance-900">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mt-1">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-card border border-slate-100">
                <img
                  src={communityImage}
                  alt="Church Worship Service"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Children & Youth Ministry */}
      <section className="py-20 bg-cream-50 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Children &amp; Youth Ministry
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft text-center">
              <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center mx-auto mb-5">
                <User className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-alliance-900 mb-2">Nursery (0-3 years)</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Safe, loving care for your little ones with trained volunteers during all services.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft text-center">
              <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center mx-auto mb-5">
                <Layers className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-alliance-900 mb-2">Children's Church (4-12 years)</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Age-appropriate Bible lessons, songs, and activities that make learning about God fun.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft text-center">
              <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center mx-auto mb-5">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-alliance-900 mb-2">Youth Group (13-18 years)</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Engaging programs that help teens grow in faith while building lasting friendships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Special Services & Events */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Special Services &amp; Events
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Communion Sunday',
                when: 'First Sunday of each month',
                desc: "We celebrate communion together as a church family, remembering Christ's sacrifice for us."
              },
              {
                title: 'Baptism Services',
                when: 'Scheduled throughout the year',
                desc: "Public declaration of faith through baptism - speak with our pastor if you're interested."
              },
              {
                title: 'Holiday Services',
                when: 'Christmas, Easter, and more',
                desc: 'Special celebration services marking important moments in the Christian calendar.'
              },
              {
                title: 'Prayer Meetings',
                when: 'Various times throughout the month',
                desc: "Dedicated times for corporate prayer, intercession, and seeking God's guidance."
              }
            ].map((card, i) => (
              <div
                key={i}
                className="rounded-2xl p-6 bg-cream-50 border border-cream-200 space-y-2"
              >
                <h3 className="text-lg font-bold text-alliance-900">{card.title}</h3>
                <p className="text-xs font-semibold text-crimson-700">{card.when}</p>
                <p className="text-slate-600 text-sm leading-relaxed pt-1">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Core Next Steps Quick Actions */}
          <div className="mt-14 pt-10 border-t border-slate-100 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={openPrayer}
              className="px-5 py-2.5 rounded-xl bg-alliance-50 hover:bg-alliance-100 text-alliance-700 font-semibold text-sm transition-colors"
            >
              Submit a Prayer Request
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sermons')}
              className="px-5 py-2.5 rounded-xl bg-alliance-50 hover:bg-alliance-100 text-alliance-700 font-semibold text-sm transition-colors"
            >
              Browse Sermons
            </button>
            <button
              type="button"
              onClick={openGive}
              className="px-5 py-2.5 rounded-xl bg-crimson-50 hover:bg-crimson-100 text-crimson-700 font-semibold text-sm transition-colors"
            >
              Give Online
            </button>
          </div>
        </div>
      </section>

      {/* Plan Your Visit Inline Form */}
      <section className="py-20 bg-cream-50 border-t border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">Plan Your Visit</h2>
              <div className="space-y-4 text-sm text-slate-700">
                <div className="p-4 rounded-xl bg-white border border-slate-200/70">
                  <strong className="text-alliance-900">Parking:</strong> Free parking is available in our church lot and on surrounding streets.
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200/70">
                  <strong className="text-alliance-900">Accessibility:</strong> Our building is wheelchair accessible with ramps and accessible restrooms.
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200/70">
                  <strong className="text-alliance-900">Coffee &amp; Fellowship:</strong> Join us for coffee and light refreshments after our 11 AM service.
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200/70">
                  <strong className="text-alliance-900">Questions?:</strong> Feel free to ask our greeters or ushers - they're happy to help!
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-card">
                <h3 className="text-2xl font-bold text-alliance-900 mb-6">
                  Let Us Know You're Coming
                </h3>

                {visitSubmitted ? (
                  <div className="text-center py-8 space-y-3">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-alliance-900">Thank You, {visitForm.name}!</h4>
                    <p className="text-slate-600 text-sm">
                      We look forward to welcoming you this week at Hendrina Alliance Church.
                    </p>
                    <button
                      type="button"
                      onClick={() => setVisitSubmitted(false)}
                      className="text-sm font-semibold text-alliance-600 hover:underline pt-2"
                    >
                      Submit another response
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleVisitSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Name *</label>
                        <input
                          type="text"
                          required
                          value={visitForm.name}
                          onChange={e => setVisitForm({ ...visitForm, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                        <input
                          type="email"
                          required
                          value={visitForm.email}
                          onChange={e => setVisitForm({ ...visitForm, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Service</label>
                        <select
                          value={visitForm.service}
                          onChange={e => setVisitForm({ ...visitForm, service: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                        >
                          <option value="9am">Sunday 9:00 AM</option>
                          <option value="11am">Sunday 11:00 AM</option>
                          <option value="wednesday">Wednesday 7:00 PM</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Number of Children</label>
                        <select
                          value={visitForm.children}
                          onChange={e => setVisitForm({ ...visitForm, children: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                        >
                          <option value="0">None</option>
                          <option value="1">1</option>
                          <option value="2">2</option>
                          <option value="3">3</option>
                          <option value="4+">4+</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Questions or Special Needs
                      </label>
                      <textarea
                        rows={3}
                        value={visitForm.questions}
                        onChange={e => setVisitForm({ ...visitForm, questions: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm shadow-sm transition-colors"
                    >
                      Submit
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
