import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BrandPage from './pages/BrandPage';
import AdminPage from './pages/AdminPage';
import BookingPage from './pages/BookingPage';
import { useAppStore } from './store/useAppStore';
import logoImg from './assets/logo.jpg';

const SNOWFLAKES = [
  { left: '8%', delay: 0, duration: 9, size: 12 },
  { left: '22%', delay: 2, duration: 11, size: 14 },
  { left: '38%', delay: 1, duration: 10, size: 10 },
  { left: '54%', delay: 3.5, duration: 12, size: 14 },
  { left: '70%', delay: 0.5, duration: 9.5, size: 12 },
  { left: '85%', delay: 2.5, duration: 11.5, size: 13 },
  { left: '93%', delay: 1.5, duration: 10.5, size: 10 },
];

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  const whatsappNumber = useAppStore((s) => s.whatsappNumber);
  const waHref = `https://wa.me/${whatsappNumber || '2348000000000'}?text=${encodeURIComponent(
    'Hello Tba.ng, I would like to chat with you.'
  )}`;
  return (
    <BrowserRouter>
      <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#FDF0F6] text-[#2E232A]">
        {/* Preloader */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FDF0F6]"
            >
              <motion.img
                src={logoImg}
                alt="Tba.ng"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="h-24 w-24 rounded-full border-2 border-[#EC56A0] object-cover shadow-lg"
              />
              <p className="mt-4 font-serif text-xl font-semibold tracking-wider text-[#2E232A]">
                Tba.ng
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-[#EC56A0]">
                Beauty &amp; Hair House
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Christmas Snowflakes */}
        <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
          {SNOWFLAKES.map((flake, i) => (
            <motion.span
              key={i}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: '105vh', opacity: [0, 0.7, 0.7, 0] }}
              transition={{
                duration: flake.duration,
                delay: flake.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ left: flake.left, fontSize: flake.size }}
              className="absolute top-0 text-[#EC56A0]/50"
            >
              ❄
            </motion.span>
          ))}
        </div>

        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/TBA-beauty-atelier"
              element={<BrandPage brandId="beauty-atelier" />}
            />
            <Route
              path="/TBA-strands-n-style"
              element={<BrandPage brandId="strands-n-style" />}
            />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
        <Footer />

        {/* Floating WhatsApp Private Chat Button */}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat with us on WhatsApp"
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 hover:shadow-xl"
        >
          <MessageCircle className="h-7 w-7" />
        </a>
      </div>
    </BrowserRouter>
  );
}
