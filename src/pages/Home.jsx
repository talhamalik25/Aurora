import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import PageTransition from '../components/PageTransition'

/* ===== Reusable scroll-triggered section ===== */
function FadeSection({ children, className = '', delay = 0, direction = 'up' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const dirs = { up: { y: 60 }, down: { y: -60 }, left: { x: 80 }, right: { x: -80 } }
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...dirs[direction] }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ===== Data ===== */
const features = [
  {
    title: 'Fine Dining Cuisine',
    desc: 'A symphony of seasonal ingredients composed by our award-winning chefs into edible masterpieces.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
      </svg>
    ),
  },
  {
    title: 'Private Dining Rooms',
    desc: 'Intimate spaces designed for exclusive celebrations, business dinners, and unforgettable evenings.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2c.6 3.3.8 5.5 0 8-1.2 3.6 0 6.3 0 8"/><path d="M8 4c.6 2.2.4 4.5-.5 6.5S6 14.7 6 17"/><path d="M16 4c-.6 2.2-.4 4.5.5 6.5s1.5 4.2 1.5 6.5"/><rect x="4" y="18" width="16" height="4" rx="1"/>
      </svg>
    ),
  },
  {
    title: 'Curated Wine Cellar',
    desc: 'Over 400 labels from the world\'s finest vineyards, hand-selected by our sommelier team.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 22h8"/><path d="M7 10h10"/><path d="M12 15v7"/><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5z"/>
      </svg>
    ),
  },
]

const bestSellers = [
  { name: 'Lobster Thermidor', price: '€68', img: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=600' },
  { name: 'Wagyu A5 Tartare', price: '€85', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600' },
  { name: 'Black Truffle Risotto', price: '€54', img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600' },
]

const testimonials = [
  { quote: '"An extraordinary culinary journey. Every dish was a revelation."', name: '@isabelle.paris', stars: 5 },
  { quote: '"The ambiance, the service, the flavors — absolute perfection in every sense."', name: '@marc.gastronome', stars: 5 },
  { quote: '"We celebrated our anniversary here. It was nothing short of magical."', name: '@elena.traveler', stars: 5 },
  { quote: '"The tasting menu was a masterclass in modern French cuisine."', name: '@james.foodie', stars: 5 },
]

/* ===== Home Page Component ===== */
export default function Home() {
  const heroWords = 'SAVOR THE EXTRAORDINARY'.split(' ')

  return (
    <PageTransition>
      {/* ===== HERO ===== */}
      <section className="relative w-full h-screen min-h-[700px] overflow-hidden" id="hero">
        {/* Background image */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800"
            alt="AURORE restaurant interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-black/30" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-5 max-w-5xl mx-auto">
          {/* Staggered headline */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 mb-6">
            {heroWords.map((word, i) => (
              <motion.span
                key={i}
                className="text-cream text-[36px] sm:text-[64px] md:text-[80px] lg:text-[110px] italic font-light leading-none"
                style={{ fontFamily: 'var(--font-heading)' }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </div>

          <motion.p
            className="text-muted-light text-base md:text-lg tracking-[0.06em] max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            Where every course tells a story of passion and craft
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-[40px]"
          >
            <Link
              to="/reservations"
              className="inline-flex items-center gap-2 px-10 py-4 border border-gold text-gold text-[0.85rem] font-medium tracking-[0.15em] uppercase transition-all duration-400 hover:bg-gold hover:text-bg-primary"
              id="hero-cta"
            >
              Reserve Your Table
              <span className="text-lg">→</span>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-muted text-[0.65rem] tracking-[0.2em] uppercase">Scroll</span>
          <motion.div
            className="w-px h-8 bg-gold/40"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top' }}
          />
        </motion.div>
      </section>

      {/* ===== FEATURE CARDS ===== */}
      <section className="py-[60px] md:py-[100px] bg-bg-primary" id="features">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-gold/20 gap-[2px] items-stretch">
            {features.map((feat, i) => (
              <FadeSection key={i} delay={i * 0.15} className="h-full">
                <motion.div
                  className="group bg-bg-card px-10 py-[60px] text-center transition-all duration-500 hover:bg-bg-card-hover h-full flex flex-col items-center justify-center"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-gold mb-[24px] flex justify-center opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                    {feat.icon}
                  </div>
                  <h3
                    className="text-cream text-xl md:text-2xl mb-[16px] italic"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {feat.title}
                  </h3>
                  <p className="text-muted-light text-sm leading-relaxed">{feat.desc}</p>
                </motion.div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SIGNATURE DISH SPOTLIGHT ===== */}
      <section className="py-[60px] md:py-[100px] bg-bg-primary" id="signature-dish">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
            <FadeSection direction="left">
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900"
                  alt="Signature dish"
                  className="w-full h-[300px] lg:h-[560px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </FadeSection>

            <FadeSection direction="right" delay={0.2}>
              <div className="p-0">
                <span
                  className="text-gold text-[13px] font-medium tracking-[0.2em] uppercase block mb-[16px]"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Chef's Signature
                </span>
                <h2
                  className="text-cream text-4xl md:text-5xl lg:text-6xl italic mb-[24px]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Le Jardin <br />d'Automne
                </h2>
                <p className="text-muted-light text-base leading-relaxed mb-[32px] max-w-[480px]">
                  A seasonal composition of roasted heritage vegetables, black truffle velouté,
                  and aged Comté foam — an ode to the French countryside crafted with
                  Michelin-star precision.
                </p>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 text-gold text-[14px] font-medium tracking-[0.12em] uppercase transition-all duration-300 hover:text-gold-light"
                >
                  Taste the Signature <span>→</span>
                </Link>
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ===== COCKTAIL SECTION (reversed) ===== */}
      <section className="py-[60px] md:py-[100px] bg-bg-primary" id="cocktails">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
            <FadeSection direction="left" delay={0.1} className="order-2 lg:order-1">
              <div className="p-0">
                <span
                  className="text-gold text-[13px] font-medium tracking-[0.2em] uppercase block mb-[16px]"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Cocktail Artistry
                </span>
                <h2
                  className="text-cream text-4xl md:text-5xl lg:text-6xl italic mb-[24px]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Midnight <br />Elixir
                </h2>
                <p className="text-muted-light text-base leading-relaxed mb-[32px] max-w-[480px]">
                  Smoked bourbon, elderflower liqueur, black walnut bitters, and a whisper
                  of Madagascar vanilla — served under a glass cloche of applewood smoke.
                </p>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 text-gold text-[14px] font-medium tracking-[0.12em] uppercase transition-all duration-300 hover:text-gold-light"
                >
                  Sip the Elegance <span>→</span>
                </Link>
              </div>
            </FadeSection>

            <FadeSection direction="right" className="order-1 lg:order-2">
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=900"
                  alt="Midnight Elixir cocktail"
                  className="w-full h-[300px] lg:h-[560px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ===== BEST SELLERS GRID ===== */}
      <section className="py-[60px] md:py-[100px] bg-bg-primary" id="best-sellers">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <FadeSection>
            <span className="text-gold text-[0.7rem] font-medium tracking-[0.25em] uppercase block mb-3">
              From Our Kitchen
            </span>
            <h2
              className="text-cream text-4xl md:text-5xl lg:text-6xl italic mb-[48px] text-left"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Best Sellers
            </h2>
          </FadeSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
            {bestSellers.map((dish, i) => (
              <FadeSection key={i} delay={i * 0.15}>
                <div className="group relative overflow-hidden cursor-pointer aspect-[4/5] w-full">
                  <img
                    src={dish.img}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-[24px]">
                    <h3
                      className="text-cream text-[18px] italic mb-2"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {dish.name}
                    </h3>
                    <span className="text-gold text-sm tracking-[0.1em]">{dish.price}</span>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-[60px] md:py-[100px] bg-bg-card" id="testimonials">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <FadeSection className="text-center mb-14">
            <span className="text-gold text-[0.7rem] font-medium tracking-[0.25em] uppercase block mb-3">
              Guest Experiences
            </span>
            <h2
              className="text-cream text-4xl md:text-5xl italic"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              What They Say
            </h2>
          </FadeSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px] items-stretch">
            {testimonials.map((t, i) => (
              <FadeSection key={i} delay={i * 0.1} className="h-full">
                <div className="bg-bg-primary border border-gold/20 p-[32px] flex flex-col h-full justify-between">
                  <div>
                    {/* Stars */}
                    <div className="text-gold text-sm flex gap-[4px] mb-[16px]">
                      {'★'.repeat(t.stars)}
                    </div>
                    <p
                      className="text-cream/80 leading-[1.7] italic mb-[20px]"
                      style={{ fontFamily: 'var(--font-heading)', fontSize: '15px' }}
                    >
                      {t.quote}
                    </p>
                  </div>
                  <span className="text-muted text-[13px] opacity-60 block mt-auto">{t.name}</span>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RESERVATION CTA ===== */}
      <section className="py-[120px] px-10 max-sm:px-5 bg-bg-primary relative overflow-hidden text-center" id="reservation-cta">
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(201,169,110,0.05) 0%, transparent 70%)' }}
        />

        <div className="relative max-w-[700px] mx-auto text-center">
          <FadeSection>
            <div className="w-12 h-px bg-gold/40 mx-auto mb-8" />
            <h2
              className="text-cream text-3xl md:text-4xl lg:text-5xl italic leading-tight mb-[32px]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Book Your Table for an Unforgettable Evening
            </h2>
            <Link
              to="/reservations"
              className="inline-block mt-[8px] px-10 py-4 border border-gold text-gold text-[0.85rem] font-medium tracking-[0.15em] uppercase transition-all duration-400 hover:bg-gold hover:text-bg-primary"
              id="cta-book"
            >
              Book Your Experience <span className="text-lg">→</span>
            </Link>
          </FadeSection>
        </div>
      </section>
    </PageTransition>
  )
}
