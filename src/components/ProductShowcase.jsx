import { useState } from 'react'
import QuickViewModal from './QuickViewModal'
import { Star, ShoppingCart, Eye } from 'lucide-react'

// Mock Data
const ALL_PRODUCTS = [
  { id: 1, name: 'Vata Calming Oil', category: 'Oils', price: 45, rating: 4.8, img: '/product_oil_1775207658919.png' },
  { id: 2, name: 'Ashwagandha Rasayana', category: 'Supplements', price: 35, rating: 4.9, img: '/product_oil_1775207658919.png' },
  { id: 3, name: 'Pitta Cooling Mist', category: 'Skincare', price: 28, rating: 4.7, img: '/product_oil_1775207658919.png' },
  { id: 4, name: 'Triphala Digest', category: 'Supplements', price: 32, rating: 4.6, img: '/product_oil_1775207658919.png' },
]

const CATEGORIES = ['All', 'Oils', 'Supplements', 'Skincare']

export default function ProductShowcase({ searchQuery }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  // Filter products by search query and category
  const filteredProducts = ALL_PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <section className="container section" style={{ background: 'var(--warm-cream)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ marginBottom: '1rem' }}>Apothecary Collection</h2>
          <p style={{ color: 'var(--earthy-sage)' }}>Crafted with intention. Packaged in glass.</p>
        </div>
        
        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: '0.5rem 1.5rem', borderRadius: '50px',
              background: activeCategory === cat ? 'var(--primary-green)' : 'transparent',
              color: activeCategory === cat ? 'white' : 'var(--primary-green)',
              border: `1px solid ${activeCategory === cat ? 'var(--primary-green)' : 'var(--earthy-sage)'}`,
              transition: 'all 0.3s ease'
            }} className="hover-scale">
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
         <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--earthy-sage)' }}>
            No products found matching your search.
         </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card glass" style={{
              borderRadius: '16px', overflow: 'hidden', padding: '1rem', cursor: 'pointer', position: 'relative'
            }}>
              <div className="product-img-wrapper" style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', height: '280px' }}>
                 <img src={product.img} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} className="product-img" />
                 
                 {/* Hover Overlay */}
                 <div className="product-overlay" style={{
                    position: 'absolute', inset: 0, background: 'rgba(27, 67, 50, 0.4)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0,
                    transition: 'opacity 0.3s ease', backdropFilter: 'blur(2px)'
                 }}>
                    <button 
                      onClick={() => setQuickViewProduct(product)}
                      style={{ 
                        background: 'white', color: 'var(--primary-green)', padding: '0.8rem 1.5rem', 
                        borderRadius: '50px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' 
                      }} className="hover-scale"
                    >
                      <Eye size={18} /> Quick View
                    </button>
                 </div>
              </div>
              
              <div style={{ padding: '1.5rem 0.5rem 0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{product.name}</h3>
                  <span style={{ fontWeight: 600, color: 'var(--primary-green)' }}>${product.price}</span>
                </div>
                <div style={{ color: 'var(--earthy-sage)', fontSize: '0.9rem', marginBottom: '1rem' }}>{product.category}</div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '0.2rem', color: '#eab308' }}>
                    <Star size={16} fill="currentColor" />
                    <span style={{ color: 'var(--text-dark)', fontSize: '0.9rem', marginLeft: '0.3rem' }}>{product.rating}</span>
                  </div>
                  <button className="add-cart-btn" style={{
                     background: 'transparent', border: '1px solid var(--primary-green)',
                     width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                     color: 'var(--primary-green)', transition: 'all 0.3s ease'
                  }}>
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}

      <style>{`
        .product-card:hover .product-overlay { opacity: 1; }
        .product-card:hover .product-img { transform: scale(1.05); }
        .add-cart-btn:hover { background: var(--primary-green) !important; color: white !important; }
      `}</style>
    </section>
  )
}
