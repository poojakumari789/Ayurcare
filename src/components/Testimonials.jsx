import React from 'react'
import { Quote } from 'lucide-react'

export default function Testimonials() {
  return (
    <section className="glass-dark section" style={{ 
      margin: '4rem 0', borderRadius: '40px', padding: '6rem 2rem', 
      position: 'relative', overflow: 'hidden' 
    }}>
      {/* Background flourishes */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%', width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(138,154,91,0.2) 0%, transparent 60%)', zIndex: 0
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <h2 style={{ marginBottom: '4rem' }}>Journeys to Balance</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { a: 'Sarah M.', text: 'The customized dosha oils changed my daily ritual completely. I finally feel rooted and calm.' },
            { a: 'David K.', text: 'Expert consultations were eye-opening. Dr. Ananya taught me to listen to my body’s natural rhythms.' },
            { a: 'Emily R.', text: 'Panchakarma was intense but incredibly renewing. My skin has never looked more radiant and clear.' }
          ].map((t, i) => (
             <div key={i} className="glass" style={{
               background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)',
               padding: '2.5rem', borderRadius: '24px', textAlign: 'left',
               boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
             }}>
               <Quote size={32} color="var(--earthy-sage)" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
               <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.8 }}>
                 "{t.text}"
               </p>
               <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--earthy-sage)' }}></div>
                 <span style={{ fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem' }}>{t.a}</span>
               </div>
             </div>
          ))}
        </div>
      </div>
    </section>
  )
}
