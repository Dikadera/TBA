import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ExternalLink, Camera, Sparkles, X, ImageOff } from 'lucide-react';
import type { BrandId, GalleryItem } from '../types';
import { useAppStore } from '../store/useAppStore';
import { buildBookingLink } from '../data/seedData';

interface BrandConfig {
  id: BrandId;
  name: string;
  handle: string;
  instagramUrl: string;
  tagline: string;
  description: string;
  heroImage: string;
  accentBadge: string;
}

const BRAND_CONFIGS: Record<BrandId, BrandConfig> = {
  'beauty-atelier': {
    id: 'beauty-atelier',
    name: 'The Beauty Atelier',
    handle: '@the_beautyatelier.ng',
    instagramUrl: 'https://instagram.com/the_beautyatelier.ng',
    tagline: 'Lashes, Brows, SPMU, Nail Care & Clinical Facials.',
    description:
      'An intimate studio dedicated to subtle enhancement, skin luminosity, and meticulous nail artistry.',
    heroImage:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=80',
    accentBadge: 'Esthetics & SPMU Studio',
  },
  'strands-n-style': {
    id: 'strands-n-style',
    name: 'Strands & Style',
    handle: '@strands_n_style1',
    instagramUrl: 'https://instagram.com/strands_n_style1',
    tagline: 'Protective Braids, Seamless Weaves, Scalp Care & Styling.',
    description:
      'Healthy-hair-first artistry combining tension-free braiding, undetectable lace melts, and restorative treatments.',
    heroImage:
      'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1400&q=80',
    accentBadge: 'Hair & Scalp Sanctuary',
  },
};

export default function BrandPage({ brandId }: { brandId: BrandId }) {
  const config = BRAND_CONFIGS[brandId];
  const { categories, services, gallery, isLoading, fetchAllData } = useAppStore();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetchAllData();
    setSelectedCategoryId('all');
  }, [brandId, fetchAllData]);

  const brandCategories = useMemo(
    () =>
      categories
        .filter((c) => c.brandId === brandId)
        .sort((a, b) => a.order - b.order),
    [categories, brandId]
  );

  const brandServices = useMemo(
    () => services.filter((s) => s.brandId === brandId),
    [services, brandId]
  );

  const brandGallery = useMemo(
    () => gallery.filter((g) => g.brandId === brandId),
    [gallery, brandId]
  );

  const visibleCategories = useMemo(() => {
    if (selectedCategoryId === 'all') return brandCategories;
    return brandCategories.filter((c) => c.id === selectedCategoryId);
  }, [brandCategories, selectedCategoryId]);

  return (
    <div className="min-h-screen bg-[#FDF0F6]">
      {/* Brand Hero */}
      <section className="relative overflow-hidden border-b border-[#F2A7CA]/25 bg-[#2E232A] text-[#FDF0F6]">
        <img
          src={config.heroImage}
          alt={config.name}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2E232A] via-[#2E232A]/70 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#EC56A0]/50 bg-[#2E232A]/70 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#EC56A0] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {config.accentBadge}
            </span>

            <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl">
              {config.name}
            </h1>
            <p className="mt-4 font-serif text-xl italic text-[#EC56A0] sm:text-2xl">
              {config.tagline}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F9DCEB]/85 sm:text-base">
              {config.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildBookingLink(config.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#EC56A0] bg-[#EC56A0] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#2E232A] transition-all hover:bg-[#FDF0F6]"
              >
                Book with {config.name}
              </a>
              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F9DCEB]/30 px-5 py-3 text-xs uppercase tracking-[0.15em] text-[#FDF0F6] transition-colors hover:border-[#EC56A0] hover:text-[#EC56A0]"
              >
                <Camera className="h-4 w-4" />
                {config.handle}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Menu */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F2A7CA]/25 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#EC56A0]">
              Service Menu
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-[#2E232A] sm:text-4xl">
              Curated Treatments
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategoryId('all')}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                selectedCategoryId === 'all'
                  ? 'bg-[#2E232A] text-[#FDF0F6]'
                  : 'border border-[#F2A7CA]/40 bg-[#F9DCEB]/60 text-[#6E5463] hover:border-[#EC56A0]'
              }`}
            >
              All Categories
            </button>
            {brandCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategoryId(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                  selectedCategoryId === cat.id
                    ? 'bg-[#2E232A] text-[#FDF0F6]'
                    : 'border border-[#F2A7CA]/40 bg-[#F9DCEB]/60 text-[#6E5463] hover:border-[#EC56A0]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-40 animate-pulse rounded-2xl border border-[#F2A7CA]/20 bg-[#F9DCEB]/60"
              />
            ))}
          </div>
        ) : visibleCategories.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-[#F2A7CA]/50 bg-[#F9DCEB]/40 p-12 text-center">
            <p className="font-serif text-xl text-[#2E232A]">
              No service categories yet.
            </p>
            <p className="mt-2 text-sm text-[#6E5463]">
              Add categories and services from the Admin Dashboard.
            </p>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {visibleCategories.map((category) => {
              const catServices = brandServices.filter(
                (s) => s.categoryId === category.id
              );

              return (
                <div key={category.id}>
                  <div className="mb-6">
                    <h3 className="font-serif text-2xl font-medium text-[#2E232A] sm:text-3xl">
                      {category.name}
                    </h3>
                    {category.description && (
                      <p className="mt-1 text-sm text-[#6E5463]">
                        {category.description}
                      </p>
                    )}
                  </div>

                  {catServices.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[#F2A7CA]/40 bg-[#F9DCEB]/30 p-6 text-sm text-[#6E5463]">
                      Services for {category.name} will be listed here soon.
                    </p>
                  ) : (
                    <div className="grid gap-5 md:grid-cols-2">
                      {catServices.map((service) => (
                        <motion.div
                          key={service.id}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          className="flex flex-col justify-between rounded-2xl border border-[#F2A7CA]/30 bg-[#F9DCEB]/45 p-6 transition-all hover:border-[#EC56A0] hover:bg-[#FDF0F6] hover:shadow-md"
                        >
                          <div>
                            {service.images && service.images.length > 0 && (
                              <div className="mb-4 grid grid-cols-2 gap-2">
                                {service.images.map((imgUrl, idx) => (
                                  <img
                                    key={idx}
                                    src={imgUrl}
                                    alt={`${service.name} ${idx + 1}`}
                                    className="h-32 w-full rounded-xl border border-[#F2A7CA]/25 object-cover"
                                  />
                                ))}
                              </div>
                            )}
                            <div className="flex items-start justify-between gap-4">
                              <h4 className="font-serif text-xl font-medium text-[#2E232A]">
                                {service.name}
                              </h4>
                              {service.priceRange && (
                                <span className="shrink-0 rounded-full bg-[#FDF0F6] px-3 py-1 text-xs font-medium text-[#EC56A0] ring-1 ring-[#F2A7CA]/30">
                                  {service.priceRange}
                                </span>
                              )}
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-[#6E5463]">
                              {service.description}
                            </p>
                            {service.subServices && service.subServices.length > 0 && (
                              <div className="mt-3 space-y-2">
                                {service.subServices.map((sub, idx) => (
                                  <div
                                    key={idx}
                                    className="rounded-xl border border-[#F2A7CA]/35 bg-[#FDF0F6]/80 px-3 py-2"
                                  >
                                    <div className="text-xs font-semibold text-[#2E232A]">
                                      {typeof sub === 'string' ? sub : sub.name}
                                    </div>
                                    {typeof sub !== 'string' &&
                                      sub.lengthOptions &&
                                      sub.lengthOptions.length > 0 && (
                                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                                          {sub.lengthOptions.map((opt, i) => (
                                            <span
                                              key={i}
                                              className="rounded-full bg-white px-2 py-0.5 text-[11px] text-[#2E232A] ring-1 ring-[#F2A7CA]/40"
                                            >
                                              {opt.length}:{' '}
                                              <span className="font-medium text-[#EC56A0]">
                                                {opt.price}
                                              </span>
                                            </span>
                                          ))}
                                        </div>
                                      )}
                                  </div>
                                ))}
                              </div>
                            )}
                            {service.lengthOptions && service.lengthOptions.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {service.lengthOptions.map((opt, idx) => (
                                  <span
                                    key={idx}
                                    className="rounded-full border border-[#F2A7CA]/40 bg-[#FDF0F6] px-2.5 py-0.5 text-[11px] font-medium text-[#2E232A]"
                                  >
                                    {opt.length}: <span className="text-[#EC56A0]">{opt.price}</span>
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-[#F2A7CA]/20 pt-4">
                            {service.duration ? (
                              <span className="inline-flex items-center gap-1.5 text-xs text-[#6E5463]">
                                <Clock className="h-3.5 w-3.5 text-[#EC56A0]" />
                                {service.duration}
                              </span>
                            ) : (
                              <span />
                            )}

                            <Link
                              to="/booking"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#EC56A0] bg-[#2E232A] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FDF0F6] transition-colors hover:bg-[#EC56A0]"
                            >
                              <span>Book</span>
                              <ExternalLink className="h-3 w-3" />
                            </Link>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Portfolio / Gallery Section */}
      <section className="border-t border-[#F2A7CA]/25 bg-[#F9DCEB]/50 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EC56A0]">
              Portfolio
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-[#2E232A] sm:text-4xl">
              Recent Results
            </h2>
          </div>

          {brandGallery.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#F2A7CA]/50 bg-[#FDF0F6] p-12 text-center">
              <ImageOff className="mx-auto h-8 w-8 text-[#EC56A0]" />
              <p className="mt-3 font-serif text-xl text-[#2E232A]">
                Gallery is currently empty
              </p>
              <p className="mt-1 text-sm text-[#6E5463]">
                Upload portfolio images in the Admin Dashboard to showcase your work.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {brandGallery.map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#F2A7CA]/30 bg-[#FDF0F6] text-left shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    {item.category && (
                      <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#EC56A0]">
                        {item.category}
                      </span>
                    )}
                    <h3 className="mt-1 font-serif text-lg font-medium text-[#2E232A]">
                      {item.title}
                    </h3>
                    {item.caption && (
                      <p className="mt-1 line-clamp-2 text-xs text-[#6E5463]">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E232A]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl overflow-hidden rounded-2xl bg-[#FDF0F6] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute right-3 top-3 z-10 rounded-full bg-[#2E232A]/70 p-2 text-[#FDF0F6] hover:bg-[#2E232A]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="max-h-[70vh] w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-serif text-2xl font-medium text-[#2E232A]">
                  {lightboxItem.title}
                </h3>
                {lightboxItem.caption && (
                  <p className="mt-1 text-sm text-[#6E5463]">
                    {lightboxItem.caption}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}