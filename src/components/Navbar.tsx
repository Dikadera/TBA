import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'The Beauty Atelier', to: '/TBA-beauty-atelier' },
    { label: 'Strands & Style', to: '/TBA-strands-n-style' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 border-b border-[#F2A7CA]/25 bg-[#FDF0F6]/90 backdrop-blur-md">
      {/* Christmas 10% Discount Banner */}
      <div className="bg-[#EC56A0] px-4 py-2 text-center text-xs font-medium tracking-wide text-white sm:text-sm">
        <span>🎄 Christmas Special: Enjoy </span>
        <span className="font-semibold underline decoration-white/60 underline-offset-2">
          10% OFF
        </span>
        <span> all bookings this festive season! ✨ </span>
        <Link
          to="/booking"
          className="ml-1.5 inline-block rounded-full bg-[#2E232A] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white transition-transform hover:scale-105"
        >
          Book Now
        </Link>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EC56A0]/60 bg-[#F9DCEB] text-[#EC56A0] transition-colors group-hover:bg-[#EC56A0] group-hover:text-[#FDF0F6]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-semibold tracking-wide text-[#2E232A]">
              Tba.ng
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E5463]">
              Beauty &amp; Hair House
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative text-sm tracking-wide transition-colors ${
                isActive(link.to)
                  ? 'font-medium text-[#EC56A0]'
                  : 'text-[#6E5463] hover:text-[#2E232A]'
              }`}
            >
              {link.label}
              {isActive(link.to) && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#EC56A0]"
                />
              )}
            </Link>
          ))}
          <Link
            to="/booking"
            className="rounded-full border border-[#EC56A0] bg-[#2E232A] px-5 py-2 text-xs font-medium uppercase tracking-[0.15em] text-[#FDF0F6] transition-all hover:bg-[#EC56A0] hover:shadow-md"
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-[#2E232A] hover:bg-[#F9DCEB] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#F2A7CA]/20 bg-[#FDF0F6] md:hidden"
          >
            <div className="flex flex-col gap-3 px-6 py-5">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`py-1.5 text-base ${
                    isActive(link.to)
                      ? 'font-medium text-[#EC56A0]'
                      : 'text-[#6E5463]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/booking"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-full border border-[#EC56A0] bg-[#2E232A] px-5 py-2.5 text-center text-xs font-medium uppercase tracking-[0.15em] text-[#FDF0F6]"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

