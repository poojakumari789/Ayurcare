import { useEffect } from 'react'
import { X, ShoppingBag } from 'lucide-react'

export default function QuickViewModal({ product, onClose }) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleEsc)
    }
  }, [onClose])

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem'
    }}>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute', inset: 0, 
          background: 'rgba(15, 36, 26, 0.6)', backdropFilter: 'blur(8px)',
          animation: 'fadeIn 0.3s ease'
        }}
      ></div>

      {/* Modal Content */}
      <div className="glass" style={{
        position: 'relative', width: '100%', maxWidth: '800px', backgroundColor: 'var(--warm-cream)',
        borderRadius: '24px', overflow: 'hidden', display: 'flex', flexDirection: 'row',
        animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      }}>
        <button onClick={onClose} style={{
           position: 'absolute', top: '1rem', right: '1rem', zIndex: 10,
           background: 'rgba(255,255,255,0.8)', border: 'none', width: '40px', height: '40px',
           borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
           cursor: 'pointer', transition: 'background 0.3s ease'
        }} className="hover-scale">
          <X size={20} color="var(--primary-green)" />
        </button>

        <div style={{ flex: 1, minHeight: '400px' }}>
          <img src={product.img} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        
        <div style={{ flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
           <span style={{ color: 'var(--earthy-sage)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', fontWeight: 600, marginBottom: '1rem', display: 'block' }}>
             {product.category}
           </span>
           <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{product.name}</h2>
           <div style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--primary-green)', marginBottom: '1.5rem' }}>
             ${product.price}
           </div>
           
           <p style={{ color: 'var(--text-dark)', opacity: 0.8, lineHeight: 1.6, marginBottom: '2rem' }}>
             Authentic Ayurvedic formulation designed to restore balance and vitality. Hand-blended in small batches utilizing ethically sourced herbs and pure botanical extracts.
           </p>

           <div style={{ display: 'flex', gap: '1rem' }}>
             <input type="number" defaultValue="1" min="1" style={{
               width: '80px', padding: '1rem', border: '1px solid var(--glass-border)', 
               borderRadius: '50px', textAlign: 'center', fontSize: '1rem', background: 'white'
             }} />
             <button className="button-glow" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
               <ShoppingBag size={18} /> Add to Cart
             </button>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 768px) {
          .glass { flexDirection: column !important; }
          .glass > div:first-of-type { minHeight: '250px' !important; }
        }
      `}</style>
    </div>
  )
}
