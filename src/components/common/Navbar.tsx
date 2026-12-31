import React, { useState, useEffect, useRef } from 'react';
import { Heart, ChevronRight, ChevronDown, Phone, Copy, Check, Sparkles, BookOpen, Users } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { CHURCH_CONTACT } from '../../data/initialData';
import { AssembledLink } from '../ui/AssembledLink';
import { SplitButton } from '../ui/SplitButton';
import { DirectionalButton } from '../ui/DirectionalButton';
import { ChurchLogo } from './ChurchLogo';
import { SuccessPulse } from '../ui/SuccessPulse';
import { useInteractionFrequency } from '../../hooks/useInteractionFrequency';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  hideLogo?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, hideLogo = false }) => {
  const { featureFlags, openGive, openPrayer, getImageBySlot } = useChurch();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutMenuOpen, setIsAboutMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);
  const aboutMenuRef = useRef<HTMLDivElement | null>(null);
  const navMenuFreq = useInteractionFrequency('nav-menu');

  const logoUrl = getImageBySlot('Church Logo', '/images/tacsa-logo.png');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    const handleOutside = (e: MouseEvent) => {
      if (aboutMenuRef.current && !aboutMenuRef.current.contains(e.target as Node)) {
        setIsAboutMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsAboutMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMobileMenuOpen]);

  // Hick's Law: 5 focused top-level items on desktop (Home via brand logo, Leadership inside About)
  const desktopLinks = [
    { id: 'services', label: 'Services' },
    { id: 'events', label: 'Events' },
    { id: 'sermons', label: 'Sermons' },
    { id: 'about', label: 'About', hasSubmenu: true },
    { id: 'contact', label: 'Contact' }
  ];

  // Mobile drawer preserves direct 1-tap access to all 7 pages
  const mobileLinks = [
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
    setIsAboutMenuOpen(false);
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
              aria-label="Hendrina Alliance Church — Go to Home"
              title="Home"
              className="flex items-center gap-2 sm:gap-2.5 text-left group focus:outline-none flex-shrink-0"
            >
              <span
                data-navbar-logo="true"
                className={`inline-flex items-center flex-shrink-0 ${
                  hideLogo ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <ChurchLogo
                  src={logoUrl}
                  alt="Hendrina Alliance Church Logo"
                  priority
                  className={`w-auto block transition-transform duration-300 group-hover:scale-105 flex-shrink-0 ${
                    isScrolled ? 'h-8' : 'h-9 lg:h-10'
                  }`}
                />
              </span>
              <span className="text-[15px] sm:text-base md:text-sm lg:text-base xl:text-lg font-bold text-alliance-900 tracking-tight whitespace-nowrap">
                Hendrina Alliance Church
              </span>
            </button>

            {/* Desktop Navigation Links — Hick's Law (5 focused items) + Assembled Underline */}
            <nav className="hidden md:flex items-center gap-2 lg:gap-4 xl:gap-5">
              {desktopLinks.map(link => {
                if (link.hasSubmenu) {
                  const isActive = currentPage === 'about' || currentPage === 'leadership';
                  return (
                    <div
                      key={link.id}
                      ref={aboutMenuRef}
                      className="relative"
                      onMouseEnter={() => setIsAboutMenuOpen(true)}
                      onMouseLeave={() => setIsAboutMenuOpen(false)}
                    >
                      <AssembledLink
                        active={isActive}
                        underlineColor="crimson"
                        aria-haspopup="menu"
                        aria-expanded={isAboutMenuOpen}
                        onClick={() => {
                          navMenuFreq.record();
                          setIsAboutMenuOpen(v => !v);
                        }}
                        className={`px-1 py-1.5 text-xs lg:text-sm whitespace-nowrap gap-1 ${
                          isActive
                            ? 'text-alliance-700 font-semibold'
                            : 'text-slate-600 hover:text-alliance-700 font-medium'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          style={{ transitionDuration: `${navMenuFreq.durationMs(200)}ms` }}
                          className={`w-3.5 h-3.5 transition-transform ${
                            isAboutMenuOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </AssembledLink>

                      {isAboutMenuOpen && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                          <div
                            role="menu"
                            style={{ animationDuration: `${navMenuFreq.durationMs(150)}ms` }}
                            className="w-56 bg-white rounded-xl border border-slate-200 shadow-2xl py-1.5 animate-in fade-in zoom-in-95"
                          >
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => handleLinkClick('about')}
                              className={`w-full px-3.5 py-2.5 text-left hover:bg-alliance-50 transition-colors flex items-start gap-2.5 group ${
                                currentPage === 'about' ? 'bg-alliance-50/70' : ''
                              }`}
                            >
                              <BookOpen className="w-4 h-4 text-alliance-600 mt-0.5 flex-shrink-0" />
                              <span className="block">
                                <span className="block text-sm font-semibold text-alliance-900 group-hover:text-alliance-700 leading-snug">
                                  Our Story &amp; Beliefs
                                </span>
                                <span className="block text-[11px] text-slate-500 mt-0.5 leading-tight">
                                  Mission, values &amp; vision
                                </span>
                              </span>
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => handleLinkClick('leadership')}
                              className={`w-full px-3.5 py-2.5 text-left hover:bg-alliance-50 transition-colors flex items-start gap-2.5 group ${
                                currentPage === 'leadership' ? 'bg-alliance-50/70' : ''
                              }`}
                            >
                              <Users className="w-4 h-4 text-alliance-600 mt-0.5 flex-shrink-0" />
                              <span className="block">
                                <span className="block text-sm font-semibold text-alliance-900 group-hover:text-alliance-700 leading-snug">
                                  Leadership
                                </span>
                                <span className="block text-[11px] text-slate-500 mt-0.5 leading-tight">
                                  Pastors, elders &amp; ministries
                                </span>
                              </span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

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
                    ...(featureFlags.enablePublicPrayerForm
                      ? [
                          {
                            label: 'Request Prayer',
                            description: 'Confidential pastoral team',
                            icon: <Sparkles className="w-4 h-4" />,
                            onClick: openPrayer
                          }
                        ]
                      : [])
                  ]}
                />
              </div>
            )}

            {/* Mobile Menu Toggle — Fitts's Law (44x44) + Animated 3-Bar Spring Morph */}
            <button
              type="button"
              onClick={() => {
                navMenuFreq.record();
                setIsMobileMenuOpen(v => !v);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              className={`md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border transition-colors active:scale-95 ${
                isMobileMenuOpen
                  ? 'bg-alliance-50 border-alliance-300 text-alliance-700'
                  : 'text-slate-700 hover:bg-slate-100 border-slate-200'
              }`}
            >
              <span className="relative w-5 h-4 flex flex-col justify-between" aria-hidden="true">
                <span
                  className={`hamburger-bar block w-5 h-[2px] rounded-full bg-current ${
                    isMobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`hamburger-bar block w-5 h-[2px] rounded-full bg-current ${
                    isMobileMenuOpen ? 'opacity-0 translate-x-2 scale-x-0' : ''
                  }`}
                />
                <span
                  className={`hamburger-bar block w-5 h-[2px] rounded-full bg-current ${
                    isMobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* EFT Copy Confirmation Toast — Pulse to Confirm Success */}
      {copiedToast && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50">
          <SuccessPulse active={copiedToast} tone="emerald" rounded="xl">
            <div className="px-4 py-3 rounded-xl bg-alliance-900 text-white text-sm font-semibold shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-150">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>EFT banking details copied!</span>
            </div>
          </SuccessPulse>
        </div>
      )}

      {/* Mobile Slide-Out Drawer — Always mounted for smooth bouncy open & close */}
      <div
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-0 ${
          isScrolled ? 'top-[76px]' : 'top-20'
        } z-50 flex justify-end overflow-hidden md:hidden transition-all duration-250 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto bg-alliance-950/50 backdrop-blur-sm'
            : 'opacity-0 pointer-events-none bg-alliance-950/0'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          data-open={isMobileMenuOpen ? 'true' : 'false'}
          className="mobile-drawer-panel w-full max-w-xs bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto overflow-x-hidden"
          onClick={e => e.stopPropagation()}
        >
          <div className="p-5 space-y-6">
            <div className="space-y-1">
              {mobileLinks.map((link, idx) => (
                <button
                  key={link.id}
                  type="button"
                  tabIndex={isMobileMenuOpen ? 0 : -1}
                  data-open={isMobileMenuOpen ? 'true' : 'false'}
                  style={{
                    transitionDelay: isMobileMenuOpen ? `${70 + idx * 45}ms` : '0ms'
                  }}
                  onClick={() => handleLinkClick(link.id)}
                  className={`drawer-cascade-item w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-left active:scale-[0.98] ${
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

            <div
              data-open={isMobileMenuOpen ? 'true' : 'false'}
              style={{ transitionDelay: isMobileMenuOpen ? '390ms' : '0ms' }}
              className="drawer-cascade-item p-4 rounded-xl bg-cream-50 border border-cream-200 space-y-1.5"
            >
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
              <div
                data-open={isMobileMenuOpen ? 'true' : 'false'}
                style={{ transitionDelay: isMobileMenuOpen ? '440ms' : '0ms' }}
                className="drawer-cascade-item"
              >
                <DirectionalButton
                  variant="alliance"
                  size="md"
                  tabIndex={isMobileMenuOpen ? 0 : -1}
                  className="w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openGive();
                  }}
                >
                  <Heart className="w-4 h-4" />
                  <span>Give Online</span>
                </DirectionalButton>
              </div>
            )}
          </div>

          <div
            data-open={isMobileMenuOpen ? 'true' : 'false'}
            style={{ transitionDelay: isMobileMenuOpen ? '470ms' : '0ms' }}
            className="drawer-cascade-item p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500"
          >
            <span>© 2026 Hendrina Alliance Church</span>
            <a
              tabIndex={isMobileMenuOpen ? 0 : -1}
              href={`tel:${CHURCH_CONTACT.phone.replace(/[^+\d]/g, '')}`}
              className="flex items-center gap-1 text-alliance-700 font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
