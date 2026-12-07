import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { courseConfig } from '../config/courseConfig';
import { SgaLogo } from './SgaLogo';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Course', href: '#about-course' },
  { label: 'Demo Class', href: '#demo-class' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects', href: '#projects' },
  { label: 'FAQs', href: '#faqs' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EAE5DA]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[88px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Exact Original Uploaded SGA Logo + Company Name */}
        <a
          href="#home"
          className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#064629] rounded"
          aria-label="SGA Architect Solutions Home"
        >
          <SgaLogo placement="header" />
          <span className="font-display font-bold text-[13px] sm:text-base lg:text-[17px] tracking-tight text-[#111111] whitespace-nowrap shrink-0">
            {courseConfig.brand.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Centre Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#2B2B2B] hover:text-[#064629] transition-colors duration-150 whitespace-nowrap shrink-0 py-1.5 border-b-2 border-transparent hover:border-[#C9A34E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Book Demo CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Desktop Book Demo Class CTA */}
          <a
            href="#register"
            className="hidden lg:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#064629] hover:bg-[#04321D] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A34E]"
          >
            <span>Book Demo Class</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          {/* Mobile Compact Book Demo CTA */}
          <a
            href="#register"
            className="lg:hidden inline-flex items-center justify-center px-3 py-2 text-xs font-semibold text-white bg-[#064629] hover:bg-[#04321D] transition-colors rounded-md whitespace-nowrap shrink-0"
          >
            Book Demo
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#111111] hover:bg-[#F7F5EF] transition-colors shrink-0 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-white border-t border-[#EAE5DA] px-4 pt-2 pb-5 shadow-md"
        >
          <div className="flex flex-col divide-y divide-[#F0ECE2]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-3 text-[15px] font-medium text-[#111111] hover:text-[#064629] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[#F0ECE2]">
            <a
              href="#register"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#064629] hover:bg-[#04321D] rounded-md transition-colors"
            >
              <span>Book Demo Class</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
