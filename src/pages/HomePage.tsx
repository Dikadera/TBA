import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Scissors, ShieldCheck, HeartHandshake, Star } from 'lucide-react';
import { buildBookingLink } from '../data/seedData';
import { useAppStore } from '../store/useAppStore';
import beautyAtelierCover from '../assets/beauty-atelier-cover.jpg';
import strandsStyleCover from '../assets/strands-style-cover.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function HomePage() {
  const { categories, reviews, fetchAllData } = useAppStore();

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const beautyCategories = useMemo(
    () => categories.filter((c) => c.brandId === 'beauty-atelier'),
    [categories]
  );

  const strandsCategories = useMemo(
    () => categories.filter((c) => c.brandId === 'strands-n-style'),
    [categories]
  );

  return (
    <div className="bg-[#FDF0F6]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#F2A7CA]/20 px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#F2A7CA]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#EC56A0]/15 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-block rounded-full border border-[#EC56A0]/50 bg-[#F9DCEB] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#EC56A0]"
          >
            AWKA, NIGERIA 🇳🇬 &bull; Beauty &amp; Hair Sanctuary
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="mt-6 font-serif text-4xl font-medium leading-[1.15] tracking-tight text-[#2E232A] sm:text-5xl md:text-6xl"
          >
            Refined Beauty &amp; Hair Artistry,{' '}
            <span className="italic text-[#EC56A0]">Thoughtfully Curated.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#6E5463] sm:text-lg"
          >
            Welcome to <strong className="font-medium text-[#2E232A]">Tba.ng Awka</strong> — home to two
            sister studios dedicated to understated elegance, healthy rituals, and timeless
            confidence.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#brands"
              className="rounded-full border border-[#EC56A0] bg-[#2E232A] px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#FDF0F6] transition-all hover:bg-[#EC56A0] hover:shadow-lg"
            >
              Explore Our Studios
            </a>
            <a
              href={buildBookingLink('Tba.ng')}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#F2A7CA] bg-transparent px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#2E232A] transition-all hover:border-[#EC56A0] hover:bg-[#F9DCEB]"
            >
              Book Consultation
            </a>
          </motion.div>
        </div>
      </section>

      {/* Dual Brand Showcase */}
      <section id="brands" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-12 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EC56A0]">
            Two Signature Experiences
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#2E232A] sm:text-4xl">
            Choose Your Studio
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Card 1: The Beauty Atelier */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#F2A7CA]/30 bg-[#F9DCEB]/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EC56A0] hover:shadow-xl"
          >
            <div className="relative h-72 overflow-hidden sm:h-80">
              <img
                src={beautyAtelierCover}
                alt="The Beauty Atelier"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E232A]/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-[#FDF0F6]">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#EC56A0]">
                    @the_beautyatelier.ng
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-medium">
                    The Beauty Atelier
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF0F6]/15 backdrop-blur-sm">
                  <Sparkles className="h-4 w-4 text-[#EC56A0]" />
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-sm leading-relaxed text-[#6E5463]">
                  Bespoke lashes, precision brows &amp; SPMU microblading, restorative
                  nail care, and clinical facials in a serene, private setting.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {beautyCategories.map((cat) => (
                    <span
                      key={cat.id}
                      className="rounded-full border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3 py-1 text-xs text-[#6E5463]"
                    >
                      {cat.name}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to="/TBA-beauty-atelier"
                className="mt-8 inline-flex items-center justify-between rounded-xl border border-[#EC56A0]/60 bg-[#FDF0F6] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#2E232A] transition-all group-hover:bg-[#2E232A] group-hover:text-[#FDF0F6]"
              >
                <span>Enter The Beauty Atelier</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Card 2: Strands & Style */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#F2A7CA]/30 bg-[#F9DCEB]/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EC56A0] hover:shadow-xl"
          >
            <div className="relative h-72 overflow-hidden sm:h-80">
              <img
                src={strandsStyleCover}
                alt="Strands & Style"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E232A]/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-[#FDF0F6]">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#EC56A0]">
                    @strands_n_style1
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-medium">
                    Strands &amp; Style
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF0F6]/15 backdrop-blur-sm">
                  <Scissors className="h-4 w-4 text-[#EC56A0]" />
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-sm leading-relaxed text-[#6E5463]">
                  Tension-free knotless braids, seamless lace &amp; microlink
                  installations, restorative scalp treatments, and editorial styling.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {strandsCategories.map((cat) => (
                    <span
                      key={cat.id}
                      className="rounded-full border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3 py-1 text-xs text-[#6E5463]"
                    >
                      {cat.name}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to="/TBA-strands-n-style"
                className="mt-8 inline-flex items-center justify-between rounded-xl border border-[#EC56A0]/60 bg-[#FDF0F6] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#2E232A] transition-all group-hover:bg-[#2E232A] group-hover:text-[#FDF0F6]"
              >
                <span>Enter Strands &amp; Style</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About / Philosophy Section */}
      <section className="border-t border-[#F2A7CA]/20 bg-[#F9DCEB]/50 px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EC56A0]">
              Our Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#2E232A]">
              Calm, Considered, Unhurried.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6E5463]">
              Every appointment at Tba.ng is designed around your comfort. We pair
              medical-grade hygiene with warm hospitality so you leave feeling
              restored—never rushed.
            </p>
          </div>

          <div className="rounded-2xl border border-[#F2A7CA]/25 bg-[#FDF0F6] p-6">
            <ShieldCheck className="h-6 w-6 text-[#EC56A0]" />
            <h3 className="mt-4 font-serif text-xl font-medium text-[#2E232A]">
              Precision &amp; Hygiene
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6E5463]">
              Sterilized tools, gentle formulations, and tension-free techniques that
              prioritize your natural lashes, brows, skin, and hair health.
            </p>
          </div>

          <div className="rounded-2xl border border-[#F2A7CA]/25 bg-[#FDF0F6] p-6">
            <HeartHandshake className="h-6 w-6 text-[#EC56A0]" />
            <h3 className="mt-4 font-serif text-xl font-medium text-[#2E232A]">
              Tailored Consultations
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6E5463]">
              Whether it’s your first microblading session or a custom wig revamp,
              our specialists guide you with honest, personalized recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* Client Reviews Section */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-10 text-center">
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#EC56A0]">
            Testimonials
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2E232A] sm:text-4xl">
            Client Love &amp; Reviews
          </h2>
        </div>

        {reviews.length === 0 ? (
          <p className="text-center text-sm text-[#6E5463]">
            Reviews added by the studio will appear here.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((rev, idx) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-2xl border border-[#F2A7CA]/35 bg-white p-6 shadow-sm transition-shadow hover:border-[#EC56A0]/60 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#EC56A0]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < rev.rating ? 'fill-[#EC56A0]' : 'text-[#F2A7CA]'
                          }`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#6E5463]">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-[#F2A7CA]/20 pt-3">
                  <div className="font-serif text-base font-semibold text-[#2E232A]">
                    {rev.name}
                  </div>
                  {rev.service && (
                    <div className="text-xs text-[#EC56A0]">{rev.service}</div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

