import React, { useState, useEffect } from 'react';
import { Menu, X, Heart, ChevronRight, Phone, Copy, Check, Sparkles } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { CHURCH_CONTACT } from '../../data/initialData';
import { AssembledLink } from '../ui/AssembledLink';
import { SplitButton } from '../ui/SplitButton';
import { DirectionalButton } from '../ui/DirectionalButton';
import { OptimizedImage } from '../ui/OptimizedImage';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const { featureFlags, openGive, openPrayer, getImageBySlot } = useChurch();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  const logoUrl = getImageBySlot('Church Logo', '/images/tacsa-logo.png');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'events', label: 'Events' },
    { id: 'sermons', label: 'Sermons' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEFT = () => {
    const bankingText = `Hendrina Alliance Church\nBank: First National Bank (FNB)\nAccount Number: 62894109241\nBranch Code: 250655\nAccount Type: Cheque / Current`;
    navigator.clipboard?.writeText(bankingText).catch(() => {});
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2600);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ease-out ${
          isScrolled ? 'px-3 sm:px-6 pt-3' : 'px-0 pt-0'
        }`}
      >
        <div
          className={`transition-all duration-300 ease-out ${
            isScrolled
              ? 'max-w-7xl mx-auto rounded-2xl bg-white/75 backdrop-blur-xl shadow-xl shadow-alliance-950/10 border border-white/70 ring-1 ring-slate-900/5 px-4 sm:px-6'
              : 'w-full rounded-none bg-white border-b border-slate-200/70 shadow-soft px-4 sm:px-6 lg:px-8'
          }`}
        >
          <div
            className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 ${
              isScrolled ? 'h-16' : 'h-20'
            }`}
          >
            {/* Brand Left */}
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2 sm:gap-2.5 text-left group focus:outline-none flex-shrink-0"
            >
              <OptimizedImage
                src={logoUrl}
                alt="Hendrina Alliance Church Logo"
                priority
                width={256}
                height={384}
                className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 flex-shrink-0 ${
                  isScrolled ? 'h-9' : 'h-10 lg:h-11'
                }`}
              />
              <span className="text-[15px] sm:text-base md:text-sm lg:text-base xl:text-lg font-bold text-alliance-900 tracking-tight whitespace-nowrap">
                Hendrina Alliance Church
              </span>
            </button>

            {/* Desktop Navigation Links — Assembled Underline */}
            <nav className="hidden md:flex items-center gap-1.5 lg:gap-3.5 xl:gap-4">
              {navLinks.map(link => {
                const isActive = currentPage === link.id;
                return (
                  <AssembledLink
                    key={link.id}
                    active={isActive}
                    underlineColor="crimson"
                    onClick={() => handleLinkClick(link.id)}
                    className={`px-1 py-1.5 text-xs lg:text-sm whitespace-nowrap ${
                      isActive
                        ? 'text-alliance-700 font-semibold'
                        : 'text-slate-600 hover:text-alliance-700 font-medium'
                    }`}
                  >
                    {link.label}
                  </AssembledLink>
                );
              })}
            </nav>

            {/* Right Split Button Action (Von Restorff + Tesler's Law) */}
            {featureFlags.enableOnlineGiving && (
              <div className="hidden md:flex items-center gap-2 flex-shrink-0">
                <SplitButton
                  variant="alliance"
                  size="sm"
                  align="right"
                  ariaLabel="More giving options"
                  label={
                    <>
                      <Heart className="w-4 h-4" />
                      <span>Give</span>
                    </>
                  }
                  onPrimaryClick={openGive}
                  items={[
                    {
                      label: 'Give Online',
                      description: 'Tithes & offerings (ZAR)',
                      icon: <Heart className="w-4 h-4" />,
                      onClick: openGive
                    },
                    {
                      label: 'Copy EFT Banking Details',
                      description: 'FNB Cheque • 62894109241',
                      icon: <Copy className="w-4 h-4" />,
                      onClick: handleCopyEFT
                    },
                    {
                      label: 'Request Prayer',
                      description: 'Confidential pastoral team',
                      icon: <Sparkles className="w-4 h-4" />,
                      onClick: openPrayer
                    }
                  ]}
                />
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* EFT Copy Confirmation Toast */}
      {copiedToast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-alliance-900 text-white text-sm font-semibold shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>EFT banking details copied!</span>
        </div>
      )}

      {/* Mobile Slide-Out Drawer */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 top-20 z-50 bg-alliance-950/50 backdrop-blur-sm flex justify-end md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="w-full max-w-xs bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-5 space-y-6">
              <div className="space-y-1">
                {navLinks.map(link => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-left transition-all ${
                      currentPage === link.id
                        ? 'bg-alliance-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-alliance-50 hover:text-alliance-700'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-60" />
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-cream-50 border border-cream-200 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-alliance-700">
                  Service Times
                </p>
                <p className="text-sm font-medium text-slate-800">
                  Sunday: {CHURCH_CONTACT.sundayMorning} &amp; {CHURCH_CONTACT.sundayContemporary}
                </p>
                <p className="text-sm text-slate-600">
                  Wednesday: {CHURCH_CONTACT.wednesdayTime}
                </p>
              </div>

              {featureFlags.enableOnlineGiving && (
                <DirectionalButton
                  variant="alliance"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openGive();
                  }}
                >
                  <Heart className="w-4 h-4" />
                  <span>Give Online</span>
                </DirectionalButton>
              )}
            </div>

            <div className="p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
              <span>© 2026 Hendrina Alliance Church</span>
              <a
                href={`tel:${CHURCH_CONTACT.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-1 text-alliance-700 font-semibold"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
