import React from 'react';
import { Star, ShieldCheck, ShoppingCart, Truck, RotateCcw, MessageSquare } from 'lucide-react';
import { useTrust } from '../context/TrustContext';
import { motion, AnimatePresence } from 'framer-motion';

const ProductHero = ({ product }) => {
  const { calculateScore, riskLevel, addToCart } = useTrust();

  return (
    <section style={{ padding: '2rem 0 4rem 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', alignItems: 'start' }}>
        
        {/* Left: Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ position: 'relative' }}
        >
          <div style={{ 
            background: 'var(--glass)', 
            borderRadius: '32px', 
            overflow: 'hidden', 
            border: '1px solid var(--glass-border)',
            aspectRatio: '1/1'
          }}>
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>
          
          {/* Trust Floating Badge */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            style={{ 
              position: 'absolute', 
              bottom: '2rem', 
              right: '-1rem', 
              background: 'rgba(15, 23, 42, 0.9)', 
              backdropFilter: 'blur(12px)',
              padding: '1.5rem',
              borderRadius: '24px',
              border: '1px solid var(--glass-border)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <div style={{ position: 'relative', width: '80px', height: '80px' }}>
              <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#1e293b" strokeWidth="3" />
                <motion.path 
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: calculateScore / 100 }}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                  fill="none" 
                  stroke={riskLevel.color} 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                />
              </svg>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'white' }}>{calculateScore}</span>
              </div>
            </div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase' }}>Reliability</span>
            <div style={{ padding: '0.2rem 0.6rem', borderRadius: '10px', background: `${riskLevel.color}22`, color: riskLevel.color, fontSize: '0.65rem', fontWeight: 'bold', border: `1px solid ${riskLevel.color}44` }}>
              {riskLevel.level} Risk
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 'bold' }}>
              {product.category}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={18} color="#22c55e" />
              <span style={{ fontSize: '0.8rem', color: '#22c55e', fontWeight: '600' }}>Verified Merchant</span>
            </div>
          </div>

          <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1rem', lineHeight: 1.1 }}>
            {product.name}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '0.2rem' }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />)}
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>(4.8 from 1,240 reviews)</span>
          </div>

          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            Experience unparalleled performance and reliability. Engineered for specialists who demand the best in modern design and functional durability.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' }}>
            <span style={{ fontSize: '2.5rem', fontWeight: '800' }}>${product.price}</span>
            <div style={{ padding: '0.5rem 1rem', background: '#22c55e22', color: '#22c55e', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 'bold' }}>
              In Stock & Ready to Ship
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <button 
              onClick={() => addToCart(product)}
              className="btn btn-primary" 
              style={{ flexGrow: 1, padding: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem' }}
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button className="btn btn-secondary" style={{ padding: '1.2rem 2rem' }}>
              Add to Wishlist
            </button>
          </div>

          {/* Feature Highlights */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '3rem' }}>
            {[
              { icon: Truck, text: "Fast Global Delivery", sub: "Ships within 24 hours" },
              { icon: RotateCcw, text: "30-Day Returns", sub: "Hassle-free process" },
              { icon: MessageSquare, text: "24/7 Priority Support", sub: "Dedicated merchant team" },
              { icon: ShieldCheck, text: "Trust Guard Protected", sub: "AI-verified transaction" }
            ].map((f, i) => (
              <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--glass)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--glass-border)' }}>
                  <f.icon size={20} color="#3b82f6" />
                </div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{f.text}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{f.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductHero;
