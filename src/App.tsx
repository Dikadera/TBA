import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BrandPage from './pages/BrandPage';
import AdminPage from './pages/AdminPage';
import BookingPage from './pages/BookingPage';
import { useAppStore } from './store/useAppStore';

export default function App() {
  const whatsappNumber = useAppStore((s) => s.whatsappNumber);
  const waHref = `https://wa.me/${whatsappNumber || '2348000000000'}?text=${encodeURIComponent(
    'Hello Tba.ng, I would like to chat with you.'
  )}`;
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#FDF0F6] text-[#2E232A]">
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
