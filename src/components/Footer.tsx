import { Link } from 'react-router-dom';
import { Camera, MapPin, Phone, Clock } from 'lucide-react';
import { buildBookingLink } from '../data/seedData';

export default function Footer() {
  return (
    <footer className="border-t border-[#F2A7CA]/25 bg-[#F9DCEB] text-[#2E232A]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <h3 className="font-serif text-2xl font-semibold tracking-wide">
              Tba.ng
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6E5463]">
              A calm, refined sanctuary uniting bespoke beauty artistry and
              elevated hair care under one roof.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]">
              Our Brands
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6E5463]">
              <li>
                <Link
                  to="/TBA-beauty-atelier"
                  className="transition-colors hover:text-[#2E232A]"
                >
                  The Beauty Atelier
                </Link>
              </li>
              <li>
                <Link
                  to="/TBA-strands-n-style"
                  className="transition-colors hover:text-[#2E232A]"
                >
                  Strands &amp; Style
                </Link>
              </li>
              <li>
                <Link
                  to="/booking"
                  className="transition-colors hover:text-[#2E232A]"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]">
              Visit &amp; Hours
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6E5463]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EC56A0]" />
                <span>Ifite Awka, Anambra, Nigeria 🇳🇬</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#EC56A0]" />
                <span>Tue – Sat: 9:00 AM – 6:30 PM</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#EC56A0]" />
                <a
                  href={buildBookingLink('Tba.ng')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#2E232A]"
                >
                  WhatsApp Concierge
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EC56A0]">
              Instagram &amp; TikTok
            </h4>
            <div className="mt-4 flex flex-col gap-3 text-sm text-[#6E5463]">
              <a
                href="https://instagram.com/the_beautyatelier.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#EC56A0]"
              >
                <Camera className="h-4 w-4 text-[#EC56A0]" />
                <span>@the_beautyatelier.ng</span>
              </a>
              <a
                href="https://instagram.com/strands_n_style1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#EC56A0]"
              >
                <Camera className="h-4 w-4 text-[#EC56A0]" />
                <span>@strands_n_style1</span>
              </a>
              <a
                href="https://tiktok.com/@_tba.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#EC56A0]"
              >
                <span className="text-xs font-bold text-[#EC56A0]">TikTok</span>
                <span>@_tba.ng</span>
              </a>
              <a
                href="https://tiktok.com/@strands_n_style"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#EC56A0]"
              >
                <span className="text-xs font-bold text-[#EC56A0]">TikTok</span>
                <span>@strands_n_style</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F2A7CA]/25 pt-6 text-xs text-[#6E5463] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Tba.ng. All rights reserved.</p>
          <p className="tracking-wide">Crafted with quiet luxury.</p>
        </div>
      </div>
    </footer>
  );
}