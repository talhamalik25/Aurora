import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-bg-primary pt-[60px] px-[20px] md:px-[40px] pb-[40px]" id="site-footer">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        {/* Logo */}
        <div className="w-full text-center mb-[32px]">
          <Link
            to="/"
            className="text-gold italic font-medium tracking-[0.15em] hover:opacity-80 transition-opacity inline-block"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(48px, 8vw, 100px)',
              lineHeight: '1',
            }}
          >
            AURORE
          </Link>
        </div>

        {/* Nav Links Row */}
        <nav className="flex justify-center gap-[40px] flex-wrap mb-[32px] w-full text-center">
          {['Home', 'Menu', 'Reservations', 'About'].map((name) => (
            <Link
              key={name}
              to={name === 'Home' ? '/' : `/${name.toLowerCase()}`}
              className="text-cream hover:text-gold text-[0.8rem] font-normal tracking-[0.15em] uppercase transition-colors duration-300"
            >
              {name}
            </Link>
          ))}
        </nav>

        {/* Social Icons Row */}
        <div className="flex justify-center gap-[24px] mb-[40px] w-full">
          {[
            {
              label: 'Instagram',
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="5"/>
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
                </svg>
              ),
            },
            {
              label: 'Facebook',
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              ),
            },
            {
              label: 'TripAdvisor',
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6.5" cy="13.5" r="3.5"/>
                  <circle cx="17.5" cy="13.5" r="3.5"/>
                  <path d="M3 13.5A6.5 6.5 0 0 1 12 8a6.5 6.5 0 0 1 9 5.5"/>
                  <path d="M12 4v4"/>
                </svg>
              ),
            },
          ].map(({ label, icon }) => (
            <a
              key={label}
              href={`https://${label.toLowerCase()}.com`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-gold hover:-translate-y-0.5 transition-all duration-300"
              aria-label={label}
            >
              {icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="w-full text-center border-t border-gold/8 pt-[24px]">
          <p className="text-cream text-[13px] opacity-40 tracking-[0.08em]" style={{ fontFamily: 'var(--font-body)' }}>
            © {new Date().getFullYear()} AURORE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
