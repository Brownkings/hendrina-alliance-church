import React from 'react';
import { useChurch } from '../../context/ChurchContext';
import { CHURCH_CONTACT } from '../../data/initialData';
import { OptimizedImage } from '../ui/OptimizedImage';
import { AssembledLink } from '../ui/AssembledLink';

interface FooterProps {
  onNavigate: (page: string) => void;
  onPlanVisit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { getImageBySlot } = useChurch();
  const logoUrl = getImageBySlot('Church Logo', '/images/tacsa-logo.png');

  return (
    <footer className="bg-alliance-950 text-slate-300 pt-16 pb-24 md:pb-10 border-t border-alliance-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-alliance-800/80">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-sm flex-shrink-0">
                <OptimizedImage
                  src={logoUrl}
                  alt="Hendrina Alliance Church Logo"
                  width={256}
                  height={384}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-white font-bold text-lg leading-tight">
                Hendrina Alliance Church
              </h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              A community of faith, hope, and love where everyone belongs.
            </p>
            <p className="text-xs font-medium text-alliance-300">
              Follow Jesus • Find Freedom • Discover Purpose
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Service Times' },
                { id: 'events', label: 'Events' },
                { id: 'sermons', label: 'Sermons' },
                { id: 'leadership', label: 'Leadership' },
                { id: 'contact', label: 'Contact' }
              ].map(link => (
                <li key={link.id}>
                  <AssembledLink
                    underlineColor="white"
                    onClick={() => onNavigate(link.id)}
                    className="text-slate-400 hover:text-white pb-0.5"
                  >
                    {link.label}
                  </AssembledLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact Info
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>{CHURCH_CONTACT.street}</li>
              <li>{CHURCH_CONTACT.town}</li>
              <li>{CHURCH_CONTACT.area}</li>
              <li className="pt-1">
                Phone:{' '}
                <AssembledLink
                  href={`tel:${CHURCH_CONTACT.phone.replace(/[^+\d]/g, '')}`}
                  underlineColor="white"
                  className="hover:text-white pb-0.5"
                >
                  {CHURCH_CONTACT.phone}
                </AssembledLink>
              </li>
              <li>
                Email:{' '}
                <AssembledLink
                  href={`mailto:${CHURCH_CONTACT.email}`}
                  underlineColor="white"
                  className="hover:text-white pb-0.5"
                >
                  {CHURCH_CONTACT.email}
                </AssembledLink>
              </li>
            </ul>
          </div>

          {/* Col 4: Service Times */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Service Times
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <span className="text-slate-200 font-medium">Sunday Morning:</span> 9:00 AM
              </li>
              <li>
                <span className="text-slate-200 font-medium">Sunday Contemporary:</span> 11:00 AM
              </li>
              <li>
                <span className="text-slate-200 font-medium">Wednesday Evening:</span> 6:00 PM
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 text-center text-xs text-slate-400">
          <p>&copy; 2026 Hendrina Alliance Church. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
