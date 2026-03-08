import React from 'react';
import { useTrust } from '../context/TrustContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cart, removeFromCart } = useTrust();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#3b82f6', textDecoration: 'none', marginBottom: '2rem', fontWeight: '600' }}>
        <ArrowLeft size={20} /> Continue Shopping
      </Link>

      <h2 style={{ fontSize: '2rem', marginBottom: '2rem', fontWeight: '800' }}>Your Shopping Cart</h2>

      <div style={{ display: 'grid', gridTemplateColumns: cart.length > 0 ? '2fr 1fr' : '1fr', gap: '3rem' }}>
        {/* Cart Items */}
        <div>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--glass)', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
              <ShoppingBag size={64} color="var(--text-muted)" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Your cart is empty.</p>
              <Link to="/" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Start Shopping</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <AnimatePresence>
                {cart.map((item, idx) => (
                  <motion.div 
                    key={`${item.id}-${idx}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    style={{ 
                      display: 'flex', 
                      gap: '1.5rem', 
                      background: 'var(--glass)', 
                      padding: '1.5rem', 
                      borderRadius: '16px', 
                      border: '1px solid var(--glass-border)',
                      alignItems: 'center'
                    }}
                  >
                    <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
                    <div style={{ flexGrow: 1 }}>
                      <h4 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{item.name}</h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Sold by: <span style={{ color: 'white', fontWeight: '600' }}>Merchant #{item.seller.seller_id.slice(0, 8)}</span></p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '0.5rem' }}>${item.price}</p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}
                      >
                        <Trash2 size={16} /> Remove
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Summary */}
        {cart.length > 0 && (
          <div style={{ 
            background: 'var(--glass)', 
            padding: '2rem', 
            borderRadius: '24px', 
            border: '1px solid var(--glass-border)', 
            height: 'fit-content',
            position: 'sticky',
            top: '6rem'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-muted)' }}>
              <span>Subtotal</span>
              <span style={{ color: 'white' }}>${total.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
              <span>Shipping</span>
              <span style={{ color: '#22c55e' }}>FREE</span>
            </div>
            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: '800' }}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', padding: '1.2rem' }}>
              Proceed to Checkout
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <CheckCircle size={14} color="#22c55e" /> Secure Transaction
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
