import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'Reservations', path: '/reservations' },
  { name: 'About', path: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[1000] h-[80px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] px-[20px] md:px-[60px] ${
          scrolled
            ? 'bg-bg-primary/85 backdrop-blur-[12px] border-b border-gold/8'
            : ''
        }`}
        id="main-navbar"
      >
        <div className="w-full h-full flex items-center justify-between relative">
          {/* Left nav links */}
          <ul className="hidden lg:flex items-center gap-[40px]">
            {navLinks.slice(0, 2).map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`text-[0.8rem] font-normal tracking-[0.18em] uppercase transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'text-gold opacity-100'
                      : 'text-cream opacity-70 hover:opacity-100 hover:text-gold'
                  }`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Logo - perfectly vertically centered on desktop */}
          <Link
            to="/"
            className="lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 text-gold text-3xl italic font-medium tracking-[0.15em] hover:opacity-80 transition-opacity duration-300"
            style={{ fontFamily: 'var(--font-heading)' }}
            id="navbar-logo"
          >
            AURORE
          </Link>

          {/* Right nav links */}
          <ul className="hidden lg:flex items-center gap-[40px]">
            {navLinks.slice(2).map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`text-[0.8rem] font-normal tracking-[0.18em] uppercase transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'text-gold opacity-100'
                      : 'text-cream opacity-70 hover:opacity-100 hover:text-gold'
                  }`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/reservations"
                className="text-[0.75rem] font-medium tracking-[0.15em] uppercase text-gold border border-gold transition-all duration-350 hover:bg-gold hover:text-bg-primary"
                style={{ padding: '10px 24px', fontFamily: 'var(--font-body)' }}
                id="navbar-cta"
              >
                Book a Table
              </Link>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            className="flex lg:hidden flex-col justify-center gap-1.5 w-8 h-8 z-[1001]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            id="navbar-hamburger"
          >
            <span
              className={`block w-full h-[1.5px] bg-cream transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
                menuOpen ? 'translate-y-[7.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block w-full h-[1.5px] bg-cream transition-all duration-350 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-full h-[1.5px] bg-cream transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
                menuOpen ? '-translate-y-[7.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[999] bg-bg-primary/97 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            id="mobile-menu"
          >
            <motion.div
              className="flex flex-col items-center gap-8"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                >
                  <Link
                    to={link.path}
                    className={`text-4xl italic transition-all duration-300 ${
                      location.pathname === link.path
                        ? 'text-gold opacity-100'
                        : 'text-cream opacity-70 hover:opacity-100 hover:text-gold'
                    }`}
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Link
                  to="/reservations"
                  className="mt-4 inline-flex items-center gap-2 px-9 py-3.5 border border-gold text-gold text-[0.85rem] font-medium tracking-[0.15em] uppercase hover:bg-gold hover:text-bg-primary transition-all duration-400"
                >
                  Book a Table
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
