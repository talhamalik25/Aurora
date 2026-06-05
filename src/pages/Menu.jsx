import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import PageTransition from '../components/PageTransition'

/* ===== Scroll-triggered fade ===== */
function FadeSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref} className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  )
}

/* ===== Menu Data ===== */
const categories = ['Starters', 'Mains', 'Desserts', 'Cocktails']

const menuItems = {
  Starters: [
    { name: 'Foie Gras Terrine', desc: 'Sauternes jelly, toasted brioche, fig compote', price: '€32', img: 'https://images.unsplash.com/photo-1550950158-d0d960dfd51f?w=500' },
    { name: 'Oysters Gratinées', desc: 'Champagne sabayon, sea herbs, lemon zest', price: '€28', img: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=500' },
    { name: 'Ceviche de Saint-Jacques', desc: 'Lime, passion fruit, pink peppercorn', price: '€26', img: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=500' },
    { name: 'Velouté de Champignons', desc: 'Wild mushroom cream, truffle oil, chive crème', price: '€22', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500' },
    { name: 'Tartare de Thon', desc: 'Sesame, avocado mousse, wasabi emulsion', price: '€30', img: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500' },
    { name: 'Burrata & Heirloom Tomato', desc: 'Basil pesto, aged balsamic, micro greens', price: '€24', img: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=500' },
  ],
  Mains: [
    { name: 'Wagyu A5 Ribeye', desc: 'Pommes purée, red wine jus, seasonal vegetables', price: '€95', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500' },
    { name: 'Lobster Thermidor', desc: 'Cognac cream, gruyère gratin, asparagus', price: '€78', img: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=500' },
    { name: 'Duck Confit', desc: 'Cherry gastrique, fondant potato, wilted spinach', price: '€52', img: 'https://images.unsplash.com/photo-1432139509613-5c4255a578a6?w=500' },
    { name: 'Sole Meunière', desc: 'Brown butter, capers, lemon, haricots verts', price: '€64', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500' },
    { name: 'Black Truffle Risotto', desc: 'Arborio rice, aged parmesan, truffle shavings', price: '€54', img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500' },
    { name: 'Rack of Lamb', desc: 'Herb crust, ratatouille, rosemary jus', price: '€68', img: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=500' },
  ],
  Desserts: [
    { name: 'Soufflé au Chocolat', desc: 'Grand Marnier, crème anglaise', price: '€22', img: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=500' },
    { name: 'Tarte Tatin', desc: 'Caramelized apple, vanilla bean ice cream', price: '€18', img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500' },
    { name: 'Crème Brûlée', desc: 'Madagascar vanilla, caramelized sugar, fresh berries', price: '€16', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500' },
    { name: 'Mille-Feuille', desc: 'Puff pastry, pastry cream, wild strawberries', price: '€20', img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500' },
    { name: 'Panna Cotta', desc: 'Rose water, pistachio crumble, raspberry coulis', price: '€17', img: 'https://images.unsplash.com/photo-1486427944544-d2c246c4df14?w=500' },
    { name: 'Assiette de Fromages', desc: 'Selection of five artisan French cheeses', price: '€24', img: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=500' },
  ],
  Cocktails: [
    { name: 'Midnight Elixir', desc: 'Smoked bourbon, elderflower, black walnut bitters', price: '€22', img: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500' },
    { name: 'Parisian Sunset', desc: 'Champagne, St-Germain, blood orange, rose', price: '€24', img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500' },
    { name: 'Velvet Noir', desc: 'Espresso martini, vanilla vodka, Kahlúa cream', price: '€20', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500' },
    { name: 'Le Jardin', desc: 'Gin, cucumber, basil, lime, tonic mist', price: '€18', img: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500' },
    { name: 'Golden Hour', desc: 'Saffron-infused rum, passion fruit, coconut foam', price: '€22', img: 'https://images.unsplash.com/photo-1587223962217-f4e4612c18a8?w=500' },
    { name: 'Rose Royale', desc: 'Lychee vodka, rose water, champagne, dried petals', price: '€26', img: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?w=500' },
  ],
}

/* ===== Menu Page ===== */
export default function Menu() {
  const [activeTab, setActiveTab] = useState('Starters')

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-40 pb-20 md:pt-48 md:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800"
            alt="Restaurant interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-bg-primary/80" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-5 md:px-10 text-center">
          <motion.span
            className="text-gold text-[0.7rem] font-medium tracking-[0.3em] uppercase block mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Curated by Our Chefs
          </motion.span>
          <motion.h1
            className="text-cream text-5xl md:text-7xl lg:text-8xl italic"
            style={{ fontFamily: 'var(--font-heading)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Our Menu
          </motion.h1>
        </div>
      </section>

      {/* Tabs + Content */}
      <section className="py-[60px] md:py-[100px] bg-bg-primary">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          {/* Tabs wrapper */}
          <FadeSection className="flex justify-center mb-16 w-full">
            <div className="flex gap-0 border-b border-gold/30 w-full justify-center overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-8 py-4 text-[0.8rem] font-medium tracking-[0.15em] uppercase transition-all duration-400 bg-transparent border-b-2 shrink-0 ${
                    activeTab === cat
                      ? 'border-gold text-gold font-semibold'
                      : 'border-transparent text-muted-light hover:text-cream'
                  }`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeSection>

          {/* Cards grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px] items-stretch"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {menuItems[activeTab].map((item, i) => (
                <motion.div
                  key={item.name}
                  className="group bg-bg-card border border-gold/5 flex flex-col hover:border-gold/20 transition-all duration-500"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  {/* Card Image */}
                  <div className="w-full h-[220px] overflow-hidden mb-[20px]">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="px-1 pb-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3
                        className="text-cream text-xl italic mb-3"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {item.name}
                      </h3>
                      <p className="text-muted-light text-sm leading-relaxed">{item.desc}</p>
                    </div>
                    {/* Price */}
                    <div className="mt-auto pt-[16px] flex items-center justify-between">
                      <span className="text-gold text-sm font-medium tracking-wider">
                        {item.price}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </PageTransition>
  )
}
