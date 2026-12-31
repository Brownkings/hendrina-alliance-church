import React, { useState } from 'react';
import { User, Layers, Sparkles, Check } from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { RevealCard } from '../components/ui/RevealCard';
import { ViewfinderFrame } from '../components/ui/ViewfinderFrame';
import { DirectionalButton } from '../components/ui/DirectionalButton';
import { RoadToTicketFlow } from '../components/common/RoadToTicketFlow';
import { OptimizedImage } from '../components/ui/OptimizedImage';
import { assetUrl } from '../utils/assetUrl';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const { featureFlags, getImageBySlot, openGive, openPrayer } = useChurch();
  const communityImage = getImageBySlot('Community Fellowship', '/images/community-fellowship.jpg');
  const kidsImage = getImageBySlot('Kids Ministry', '/images/kids-ministry.jpg');
  const youthImage = getImageBySlot('Youth Fellowship', '/images/youth-fellowship.jpg');
  const nurseryImage = assetUrl('/images/kids-thumbs-up.jpg');
  const [selectedServicePreset, setSelectedServicePreset] = useState<string>('9am');

  const handleReserveService = (serviceId: string) => {
    setSelectedServicePreset(serviceId);
    const el = document.getElementById('plan-visit-flow');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Service Schedule
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 focus-stage">
            {[
              {
                id: '9am',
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
                id: '11am',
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
                id: 'wednesday',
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
              <RevealCard key={service.id} delayMs={idx * 70} className="focus-stage-item">
                <div className="h-full bg-white rounded-2xl overflow-hidden border border-slate-200/70 shadow-soft hover:shadow-card transition-all flex flex-col">
                  <div className={`${idx === 1 ? 'bg-[#b91c1c]' : 'bg-alliance-600'} text-white px-6 py-5 text-center`}>
                    <span className="text-xs font-semibold uppercase tracking-widest text-white/80 block">
                      {service.day}
                    </span>
                    <span className="text-3xl font-bold mt-1 block">{service.time}</span>
                  </div>
                  <div className="p-7 flex-1 flex flex-col space-y-4">
                    <h3 className="text-xl font-bold text-alliance-900">{service.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
                    <ul className="space-y-2 pt-2 flex-1">
                      {service.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check className="w-4 h-4 text-alliance-600 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3">
                      <DirectionalButton
                        variant={idx === 1 ? 'crimson' : 'outline-alliance'}
                        size="sm"
                        className="w-full"
                        onClick={() => handleReserveService(service.id)}
                      >
                        Reserve This Service
                      </DirectionalButton>
                    </div>
                  </div>
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <RevealCard className="lg:col-span-6 space-y-6">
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
            </RevealCard>

            <RevealCard variant="mask-up" delayMs={120} className="lg:col-span-6">
              <ViewfinderFrame label="WHAT TO EXPECT" className="rounded-2xl shadow-card border border-slate-100">
                <OptimizedImage
                  src={communityImage}
                  alt="Church Worship Service"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-[400px] object-cover object-[50%_25%] group-hover:scale-105 transition-transform duration-500"
                />
              </ViewfinderFrame>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* Children & Youth Ministry */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Children &amp; Youth Ministry
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 focus-stage">
            {[
              {
                title: 'Nursery (0-3 years)',
                desc: 'Safe, loving care for your little ones with trained volunteers during all services.',
                image: nurseryImage,
                alt: 'Smiling children at Hendrina Alliance Church',
                focal: 'object-[50%_82%]',
                tag: 'AGES 0–3',
                icon: <User className="w-5 h-5" />,
                delay: 0
              },
              {
                title: "Children's Church (4-12 years)",
                desc: 'Age-appropriate Bible lessons, songs, and activities that make learning about God fun.',
                image: kidsImage,
                alt: "Children's Church gathered outside Hendrina Alliance Church",
                focal: 'object-[50%_45%]',
                tag: 'AGES 4–12',
                icon: <Layers className="w-5 h-5" />,
                delay: 90
              },
              {
                title: 'Youth Group (13-18 years)',
                desc: 'Engaging programs that help teens grow in faith while building lasting friendships.',
                image: youthImage,
                alt: 'Hendrina Alliance Church Youth holding GREAT letters',
                focal: 'object-[50%_35%]',
                tag: 'AGES 13–18',
                icon: <Sparkles className="w-5 h-5" />,
                delay: 180
              }
            ].map(card => (
              <RevealCard key={card.title} delayMs={card.delay} className="focus-stage-item h-full">
                <div className="h-full bg-white rounded-2xl overflow-hidden border border-slate-200/70 shadow-soft hover:shadow-card transition-all flex flex-col group">
                  <ViewfinderFrame label={card.tag} className="aspect-[16/10] bg-alliance-950">
                    <OptimizedImage
                      src={card.image}
                      alt={card.alt}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`w-full h-full object-cover ${card.focal} transition-transform duration-500 group-hover:scale-105`}
                    />
                  </ViewfinderFrame>
                  <div className="p-6 pt-3 flex-1 flex flex-col">
                    <div className="-mt-9 mb-3 relative z-10 w-12 h-12 rounded-xl bg-white shadow-md border border-slate-100 text-alliance-600 flex items-center justify-center">
                      {card.icon}
                    </div>
                    <h3 className="text-xl font-bold text-alliance-900 mb-2">{card.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* Special Services & Events */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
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
              <RevealCard key={i} delayMs={i * 70}>
                <div className="h-full rounded-2xl p-6 bg-cream-50 border border-cream-200 space-y-2">
                  <h3 className="text-lg font-bold text-alliance-900">{card.title}</h3>
                  <p className="text-xs font-semibold text-crimson-700">{card.when}</p>
                  <p className="text-slate-600 text-sm leading-relaxed pt-1">{card.desc}</p>
                </div>
              </RevealCard>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-slate-100 flex flex-wrap items-center justify-center gap-3">
            {featureFlags.enablePublicPrayerForm && (
              <DirectionalButton variant="outline-alliance" size="md" onClick={openPrayer}>
                Submit a Prayer Request
              </DirectionalButton>
            )}
            <DirectionalButton variant="outline-alliance" size="md" onClick={() => onNavigate('sermons')}>
              Browse Sermons
            </DirectionalButton>
            <DirectionalButton variant="crimson" size="md" onClick={openGive}>
              Give Online
            </DirectionalButton>
          </div>
        </div>
      </section>

      {/* Plan Your Visit — Road to Ticket Flow */}
      <section
        id="plan-visit-flow"
        className="scroll-mt-24 py-12 sm:py-16 lg:py-20 bg-cream-50 border-t border-cream-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <RevealCard variant="slide" className="lg:col-span-5 space-y-6">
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
            </RevealCard>

            <RevealCard variant="slide" delayMs={100} className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-card">
                <h3 className="text-2xl font-bold text-alliance-900 mb-5">
                  Get Your Sunday Welcome Pass
                </h3>
                <RoadToTicketFlow initialService={selectedServicePreset} notchBgClass="bg-white" />
              </div>
            </RevealCard>
          </div>
        </div>
      </section>
    </div>
  );
};
