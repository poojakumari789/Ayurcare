import { useEffect, useRef } from 'react'
import { Leaf, Droplet, Sparkles } from 'lucide-react'

const services = [
  {
    title: 'Dosha Balancing',
    desc: 'Restore harmony to your Vata, Pitta, and Kapha energies with our personalized formulations.',
    icon: <Leaf size={32} color="var(--earthy-sage)" />
  },
  {
    title: 'Panchakarma Detox',
    desc: 'Deep cellular cleansing therapies utilizing pure, organic herbal oils and ancient techniques.',
    icon: <Droplet size={32} color="var(--soft-mint)" />
  },
  {
    title: 'Holistic Radiance',
    desc: 'Rejuvenate your skin and spirit with our glowing rasayana treatments tailored for you.',
    icon: <Sparkles size={32} color="var(--primary-green)" />
  }
]

export default function ServicesGrid() {
  const gridRef = useRef(null)

  useEffect(() => {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.fromTo('.service-card',
        { y: 100, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power2.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
          }
        }
      )
    }
  }, [])

  return (
    <section ref={gridRef} className="container section" style={{ position: 'relative' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Our Healing Offerings</h2>
        <p style={{ color: 'var(--earthy-sage)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Embrace the power of nature through our carefully curated Ayurvedic therapies.
        </p>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'
      }}>
        {services.map((svc, i) => (
          <div key={i} className="service-card glass" style={{
            padding: '2.5rem', borderRadius: '24px', textAlign: 'center', position: 'relative', overflow: 'hidden', cursor: 'default'
          }}>
            {/* Decorative Radial Glow */}
            <div style={{
              position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px',
              background: 'radial-gradient(circle, var(--soft-mint) 0%, transparent 70%)', zIndex: 0, opacity: 0.5
            }}></div>
            
            <div style={{ 
              width: '80px', height: '80px', background: 'var(--warm-cream)', 
              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
              margin: '0 auto 1.5rem auto', position: 'relative', zIndex: 1, border: '1px solid var(--glass-border)'
            }}>
              {svc.icon}
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>{svc.title}</h3>
            <p style={{ color: 'var(--text-dark)', opacity: 0.8, lineHeight: 1.6, position: 'relative', zIndex: 1 }}>{svc.desc}</p>
          </div>
        ))}
      </div>

      <style>{`
        .service-card { transition: transform 0.4s ease, box-shadow 0.4s ease; border: 1px solid transparent; }
        .service-card:hover { 
          transform: translateY(-10px); 
          box-shadow: 0 20px 40px rgba(0,0,0,0.05); 
          border: 1px solid var(--earthy-sage); 
        }
      `}</style>
    </section>
  )
}
