import React from 'react'
import { Calendar } from 'lucide-react'

const EXPERTS = [
  { name: 'Dr. Ananya Sharma', title: 'Ayurvedic Physician', img: '/expert_avatar_1775207676644.png' },
  { name: 'Vaidya R. Patel', title: 'Panchakarma Specialist', img: '/expert_avatar_1775207676644.png' },
  { name: 'Dr. Meera Nanda', title: 'Holistic Nutritionist', img: '/expert_avatar_1775207676644.png' }
]

export default function Experts() {
  return (
    <section className="container section" style={{ textAlign: 'center' }}>
      <h2 style={{ marginBottom: '1rem' }}>Meet Your Healers</h2>
      <p style={{ color: 'var(--earthy-sage)', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
        Our experienced practitioners combine centuries-old wisdom with a modern holistic approach to guide your wellness journey.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '3rem' }}>
        {EXPERTS.map((expert, i) => (
          <div key={i} style={{ textAlign: 'center' }} className="hover-scale">
            {/* Gradient Circle Wrapper */}
            <div style={{
              width: '200px', height: '200px', margin: '0 auto 1.5rem auto',
              borderRadius: '50%', padding: '4px',
              background: 'linear-gradient(135deg, var(--soft-mint), var(--primary-green))',
              position: 'relative'
            }}>
              <div style={{
                background: 'var(--warm-cream)', width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden'
              }}>
                 <img src={expert.img} alt={expert.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
            
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.2rem' }}>{expert.name}</h3>
            <p style={{ color: 'var(--earthy-sage)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: 500 }}>{expert.title}</p>
            
            <button className="button-glow" style={{
              background: 'transparent', color: 'var(--primary-green)', border: '1px solid var(--primary-green)',
              padding: '0.5rem 1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600
            }}>
              <Calendar size={16} /> Book Session
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
