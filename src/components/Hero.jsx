import { useEffect, useRef } from 'react'

export default function Hero() {
  const containerRef = useRef(null)
  
  useEffect(() => {
    if (window.gsap) {
      const tl = window.gsap.timeline()
      tl.fromTo('.hero-text', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out', delay: 0.2 }
      )
      .fromTo('.hero-orb', 
        { scale: 0.8, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 1.5, ease: 'elastic.out(1, 0.5)' },
        "-=0.8"
      )

      window.gsap.to('.dosha-pill', {
        rotation: 360,
        transformOrigin: '150px 150px',
        duration: 20,
        repeat: -1,
        ease: 'linear'
      })
    }
  }, [])

  return (
    <section ref={containerRef} className="container section" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '8rem',
      gap: '4rem'
    }}>
      <div style={{ flex: 1 }}>
        <h1 className="hero-text" style={{ marginBottom: '1.5rem' }}>
          Awaken Your <br/>
          <span style={{ color: 'var(--earthy-sage)', fontStyle: 'italic' }}>Prakṛti</span> Naturally
        </h1>
        <p className="hero-text" style={{ fontSize: '1.2rem', marginBottom: '2.5rem', maxWidth: '500px' }}>
          Discover the ancient wisdom of true healing. Bespoke dosha balancing designed for your unique elemental constitution.
        </p>
        <div className="hero-text" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <button className="button-glow" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Discover Your Dosha
          </button>
          <a href="#" style={{ fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="hover-scale">
            <span>Explore Shop</span>
            <span>→</span>
          </a>
        </div>

        <div className="hero-text" style={{ 
          display: 'flex', gap: '3rem', marginTop: '4rem', 
          borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' 
        }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', margin: 0 }}>5k+</h2>
            <p style={{ margin: 0, color: 'var(--earthy-sage)' }}>Healed Clients</p>
          </div>
          <div>
            <h2 style={{ fontSize: '2.5rem', margin: 0 }}>100%</h2>
            <p style={{ margin: 0, color: 'var(--earthy-sage)' }}>Natural Herbs</p>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <div className="hero-orb glass" style={{
          width: '500px', height: '500px', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative'
        }}>
          {/* Using the generated image we will copy to public folder. We'll rename it in the copy cmd if possible, but let's assume it matches *_*.png -> could be hero_prakrti_1775207624516.png */}
          <img 
            src="/hero_prakrti_1775207624516.png" 
            alt="Prakrti Elements" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
            onError={(e) => {
              e.target.style.display='none';
              e.target.nextSibling.style.display='block';
            }}
          />
          {/* Fallback orb if image fails */}
          <div style={{ display: 'none', width: '100%', height: '100%', borderRadius: '50%', background: 'radial-gradient(circle, var(--soft-mint) 0%, var(--primary-green) 100%)' }}></div>
          
          {/* Orbiting dosha pills */}
          <div className="dosha-pill" style={{
             position: 'absolute', width: '10px', height: '10px', background: 'var(--warm-cream)', 
             borderRadius: '50%', top: '50px', left: '50px', boxShadow: '0 0 10px rgba(255,255,255,0.8)'
          }}></div>
          <div className="dosha-pill" style={{
             position: 'absolute', width: '15px', height: '15px', background: 'var(--earthy-sage)', 
             borderRadius: '50%', bottom: '80px', right: '40px', boxShadow: '0 0 10px var(--earthy-sage)',
             animationDelay: '-2s'
          }}></div>
        </div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          section { flex-direction: column; text-align: center; paddingTop: 6rem !important; }
          h1 { fontSize: 3rem !important; }
          .hero-text { margin: 0 auto; justify-content: center; }
          .hero-orb { width: 300px !important; height: 300px !important; }
        }
      `}</style>
    </section>
  )
}
