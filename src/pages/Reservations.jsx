import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/PageTransition'

const timeSlots = ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM']

export default function Reservations() {
  const [form, setForm] = useState({
    name: '', email: '', date: '', time: '8:00 PM', guests: '2', requests: '',
  })
  const [toast, setToast] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setToast(true)
    setTimeout(() => setToast(false), 4000)
    setForm({ name: '', email: '', date: '', time: '8:00 PM', guests: '2', requests: '' })
  }

  const inputClasses = 'w-full py-[14px] px-[16px] bg-transparent border border-gold/40 text-cream placeholder:text-muted/60 rounded-none focus:border-gold transition-colors duration-300 font-inherit color-inherit'
  const labelClasses = 'block mb-[8px] text-[13px] tracking-[0.1em] opacity-70 text-cream'

  return (
    <PageTransition>
      {/* Two-column layout */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-screen bg-bg-primary pt-[80px]" id="reservations-section">
        
        {/* Left image side (hidden on mobile) */}
        <div className="hidden lg:block relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=800"
            alt="Elegant dining setup"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-12">
            <blockquote
              className="text-cream/80 text-2xl md:text-3xl italic leading-snug mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              "Every great meal begins with a reservation, every lasting memory begins with intention."
            </blockquote>
            <span className="text-gold text-[0.75rem] tracking-[0.2em] uppercase">— Chef Antoine Lefèvre</span>
          </div>
        </div>

        {/* Right form side */}
        <div className="px-5 py-[80px] md:px-[60px] flex flex-col justify-center bg-bg-card">
          <div className="max-w-[500px] w-full mx-auto">
            <span className="text-gold text-[0.7rem] font-medium tracking-[0.3em] uppercase block mb-2">
              Reserve Your Experience
            </span>
            <h1
              className="text-cream text-4xl md:text-5xl italic mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Book Your Table
            </h1>
            <p className="text-muted-light text-sm mb-10">
              Fill in the details below and we'll prepare an unforgettable evening for you.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-[24px]" id="reservation-form">
              {/* Name */}
              <div>
                <label className={labelClasses}>Full Name</label>
                <input
                  type="text" name="name" required
                  value={form.name} onChange={handleChange}
                  placeholder="Your full name"
                  className={inputClasses}
                />
              </div>

              {/* Email */}
              <div>
                <label className={labelClasses}>Email</label>
                <input
                  type="email" name="email" required
                  value={form.email} onChange={handleChange}
                  placeholder="your@email.com"
                  className={inputClasses}
                />
              </div>

              {/* Date + Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClasses}>Date</label>
                  <input
                    type="date" name="date" required
                    value={form.date} onChange={handleChange}
                    className={`${inputClasses} [color-scheme:dark]`}
                  />
                </div>
                <div>
                  <label className={labelClasses}>Time</label>
                  <select
                    name="time" value={form.time} onChange={handleChange}
                    className={inputClasses}
                  >
                    {timeSlots.map((t) => (
                      <option key={t} value={t} className="bg-bg-card text-cream">{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className={labelClasses}>Number of Guests</label>
                <select
                  name="guests" value={form.guests} onChange={handleChange}
                  className={inputClasses}
                >
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n} className="bg-bg-card text-cream">
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Special Requests */}
              <div>
                <label className={labelClasses}>Special Requests</label>
                <textarea
                  name="requests" rows="4"
                  value={form.requests} onChange={handleChange}
                  placeholder="Allergies, celebrations, seating preferences..."
                  className={`${inputClasses} resize-none`}
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                className="w-full bg-gold text-bg-primary py-4 px-[48px] text-[0.85rem] font-semibold tracking-[0.15em] uppercase transition-all duration-400 hover:bg-gold-light mt-[8px]"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                id="reservation-submit"
              >
                Confirm Reservation
              </motion.button>
            </form>
          </div>
        </div>
      </section>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="fixed bottom-10 right-10 bg-gold text-bg-primary px-8 py-5 z-[9999] shadow-2xl flex items-center gap-3"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            id="reservation-toast"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span className="text-[0.9rem] font-medium">
              Your table has been reserved. See you soon.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
