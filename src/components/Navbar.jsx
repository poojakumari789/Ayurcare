import { useEffect, useRef } from 'react'
import { Search, ShoppingBag, Menu } from 'lucide-react'

export default function Navbar({ searchQuery, setSearchQuery }) {
  const navRef = useRef(null)

  useEffect(() => {
    if (window.gsap && window.ScrollTrigger) {
      // Scroll-shrink animation
      window.gsap.to(navRef.current, {
        scrollTrigger: {
          start: 'top top',
          end: '+=100',
          scrub: true,
        },
        paddingTop: '0.75rem',
        paddingBottom: '0.75rem',
        backgroundColor: 'rgba(253, 251, 247, 0.9)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.05)'
      })
    }
  }, [])

  return (
    <nav ref={navRef} className="glass" style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      padding: '1.5rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 1000,
      transition: 'padding 0.3s ease'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <h1 style={{ fontSize: '2rem', margin: 0, cursor: 'pointer' }}>Ayurcare.</h1>
        <ul style={{
          display: 'flex', gap: '1.5rem', listStyle: 'none', margin: 0, padding: 0
        }} className="nav-links">
          {['Home', 'Shop', 'Consult', 'Journal'].map(link => (
             <li key={link}>
               <a href="#" style={{
                 fontWeight: 500, fontSize: '1.1rem', position: 'relative', paddingBottom: '0.2rem'
               }} className="nav-link">{link}</a>
             </li>
          ))}
        </ul>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{
          position: 'relative', display: 'flex', alignItems: 'center'
        }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', color: '#8A9A5B' }} />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: '0.6rem 1rem 0.6rem 2.5rem',
              borderRadius: '50px',
              border: '1px solid var(--glass-border)',
              background: 'rgba(255,255,255,0.5)',
              fontFamily: 'inherit',
              outline: 'none',
              width: '200px'
            }}
          />
        </div>
        <div style={{ position: 'relative', cursor: 'pointer' }} className="hover-scale">
          <ShoppingBag size={24} color="var(--primary-green)" />
          <span style={{
            position: 'absolute', top: '-5px', right: '-5px',
            background: 'var(--earthy-sage)', color: 'white',
            fontSize: '0.7rem', width: '16px', height: '16px',
            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>2</span>
        </div>
        <button className="button-glow">Login / Sign Up</button>
        <Menu size={24} style={{ display: 'none' }} className="mobile-menu" />
      </div>

      <style>{`
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0; height: 2px;
          bottom: 0; left: 0;
          background-color: var(--primary-green);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }
        @media (max-width: 768px) {
          .nav-links, .button-glow, input { display: none !important; }
          .mobile-menu { display: block !important; cursor: pointer; }
        }
      `}</style>
    </nav>
  )
}
