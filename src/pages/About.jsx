import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import PageTransition from '../components/PageTransition'

function FadeSection({ children, className = '', delay = 0, direction = 'up' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const dirs = { up: { y: 50 }, left: { x: 60 }, right: { x: -60 } }
  return (
    <motion.div
      ref={ref} className={className}
      initial={{ opacity: 0, ...dirs[direction] }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  )
}

const values = [
  {
    title: 'Seasonal Integrity',
    desc: 'Every ingredient is sourced at the peak of its season from local farms and artisan producers we trust personally.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
  },
  {
    title: 'Artisan Craft',
    desc: 'Every plate is an expression of technique refined over decades — classical roots with contemporary vision.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
  },
  {
    title: 'Memorable Experiences',
    desc: 'We don\'t just serve dinner. We curate moments — from the first amuse-bouche to the final petit four.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
  },
]

const team = [
  {
    name: 'Antoine Lefèvre',
    role: 'Executive Chef',
    desc: 'Two Michelin stars. Trained under Alain Ducasse. Pioneer of modern French cuisine with Asian influences.',
    img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500',
  },
  {
    name: 'Marie Dubois',
    role: 'Pastry Chef',
    desc: 'Award-winning pâtissière with a flair for architectural desserts and unexpected flavor combinations.',
    img: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=500',
  },
  {
    name: 'Julien Moreau',
    role: 'Head Sommelier',
    desc: 'Curator of our 400-label cellar. Master of Wine candidate with a passion for organic vintages.',
    img: 'https://images.unsplash.com/photo-1542190891-2093d38760f2?w=500',
  },
]

export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-40 pb-20 md:pt-48 md:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=1800"
            alt="Chef at work"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-bg-primary/75" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-5 md:px-10 text-center">
          <motion.span
            className="text-gold text-[0.7rem] font-medium tracking-[0.3em] uppercase block mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Our Story
          </motion.span>
          <motion.h1
            className="text-cream text-5xl md:text-7xl lg:text-8xl italic"
            style={{ fontFamily: 'var(--font-heading)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            About Aurore
          </motion.h1>
        </div>
      </section>

      {/* Story — Editorial layout */}
      <section className="py-[60px] md:py-[100px] bg-bg-primary">
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[40px]">
          {/* Block 1: Text left, Image right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center mb-24 md:mb-36">
            <FadeSection direction="left">
              <span className="text-gold text-[0.7rem] font-medium tracking-[0.25em] uppercase block mb-4">
                The Beginning
              </span>
              <h2
                className="text-cream text-3xl md:text-5xl italic mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Born from a Love <br />of French Cuisine
              </h2>
              <p className="text-muted-light text-base leading-relaxed mb-5">
                AURORE was founded in 2012 by Chef Antoine Lefèvre, whose vision was deceptively simple:
                to create a dining experience that honored the grand traditions of French cuisine while
                embracing the bold, unexpected flavors of the modern world.
              </p>
              <p className="text-muted-light text-base leading-relaxed">
                Named after the French word for "dawn," AURORE represents new beginnings — a restaurant
                where every evening marks the start of something extraordinary. What began as a
                12-seat atelier in the Marais has grown into one of Paris's most celebrated dining destinations.
              </p>
            </FadeSection>

            <FadeSection direction="right" delay={0.15}>
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800"
                  alt="Restaurant kitchen"
                  className="w-full h-[300px] lg:h-[520px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </FadeSection>
          </div>

          {/* Block 2: Image left, Text right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
            <FadeSection direction="left" className="order-2 lg:order-1">
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800"
                  alt="Fine dining experience"
                  className="w-full h-[300px] lg:h-[520px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </FadeSection>

            <FadeSection direction="right" delay={0.15} className="order-1 lg:order-2">
              <span className="text-gold text-[0.7rem] font-medium tracking-[0.25em] uppercase block mb-4">
                The Experience
              </span>
              <h2
                className="text-cream text-3xl md:text-5xl italic mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                More Than <br />a Meal
              </h2>
              <p className="text-muted-light text-base leading-relaxed mb-5">
                At AURORE, dining is a performance. Our open kitchen becomes a stage where
                culinary artistry unfolds before your eyes. The flickering candlelight, the soft murmur
                of conversation, the clink of crystal — every detail is orchestrated.
              </p>
              <p className="text-muted-light text-base leading-relaxed">
                We believe that the spaces between courses are as important as the courses themselves.
                That's why our service is unhurried, our sommelier recommendations are personal,
                and our desserts are always worth the wait.
              </p>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* Philosophy / Values */}
      <section className="py-[60px] md:py-[100px] bg-bg-card">
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[40px]">
          <FadeSection className="text-center mb-16">
            <span className="text-gold text-[0.7rem] font-medium tracking-[0.25em] uppercase block mb-3">
              What Guides Us
            </span>
            <h2
              className="text-cream text-4xl md:text-5xl italic"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Our Philosophy
            </h2>
          </FadeSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <FadeSection key={i} delay={i * 0.12}>
                <div className="text-center px-4">
                  <div className="text-gold mb-6 flex justify-center opacity-70">{v.icon}</div>
                  <h3
                    className="text-cream text-2xl italic mb-4"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {v.title}
                  </h3>
                  <p className="text-muted-light text-sm leading-relaxed">{v.desc}</p>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-[60px] md:py-[100px] bg-bg-primary">
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[40px]">
          <FadeSection className="text-center mb-16">
            <span className="text-gold text-[0.7rem] font-medium tracking-[0.25em] uppercase block mb-3">
              The Visionaries
            </span>
            <h2
              className="text-cream text-4xl md:text-5xl italic"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Meet Our Team
            </h2>
          </FadeSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <FadeSection key={i} delay={i * 0.12}>
                <div className="group">
                  <div className="overflow-hidden mb-6 aspect-[3/4]">
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="text-gold text-[0.7rem] tracking-[0.2em] uppercase block mb-1">
                    {member.role}
                  </span>
                  <h3
                    className="text-cream text-2xl italic mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {member.name}
                  </h3>
                  <p className="text-muted-light text-sm leading-relaxed">{member.desc}</p>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
