import { predictReview } from "../api";
import React, { useState } from 'react';
import { useTrust } from '../context/TrustContext';
import { User, Star, Send, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Reviews = () => {
  const { reviewTexts, addReview } = useTrust();
  const [newReview, setNewReview] = useState('');

  const handleSubmit = async (e) => {
      e.preventDefault();

      if (!newReview.trim()) return;

      try {
        const result = await predictReview(newReview);

        console.log("AI result:", result);

        addReview(newReview, result.label !== "genuine");

      } catch (error) {
        console.error("API error:", error);

        // fallback if API fails
        addReview(newReview);
      }

      setNewReview('');
    };

  return (
    <section style={{ padding: '4rem 0', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        <h2 style={{ fontSize: '1.8rem', marginBottom: '2.5rem' }}>Customer Reviews</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '4rem' }}>
          {/* Review List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <AnimatePresence initial={false}>
              {reviewTexts.map((review, idx) => (
                <motion.div
                  key={review.id || idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-card"
                  style={{
                    padding: '1.5rem',
                    borderLeft: `4px solid ${review.type === 'suspicious' ? '#ef4444' : '#22c55e'}`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--glass)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={20} color="var(--text-muted)" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Anonymous User</div>
                        <div style={{ display: 'flex', gap: '1px' }}>
                          {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="#fbbf24" color="#fbbf24" />)}
                        </div>
                      </div>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{review.timestamp || 'Verified Purchase'}</span>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>"{review.text}"</p>
                  {review.type === 'suspicious' && (
                    <div style={{ marginTop: '0.5rem', fontSize: '0.7rem', color: '#ef4444', fontWeight: 'bold' }}>⚠️ AI Flagged: Suspicious Review Pattern</div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Add Review Sidebar */}
          <div>
            <div className="glass-card" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Post a Review</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Your feedback helps the community. <span style={{ color: 'var(--primary)' }}>Please avoid repetitive content.</span>
              </p>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <textarea
                  value={newReview}
                  onChange={(e) => setNewReview(e.target.value)}
                  placeholder="Share your experience with this product..."
                  style={{ width: '100%', height: '120px', resize: 'none' }}
                />
                <button
                  type="submit"
                  style={{
                    padding: '1rem',
                    borderRadius: '8px',
                    background: 'var(--primary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  Post Review <Send size={18} />
                </button>
              </form>

              <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>
                  <ShieldCheck size={16} />
                  <span style={{ fontWeight: 'bold', fontSize: '0.8rem' }}>AI Guard Active</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  This platform uses **TrustScore AI** to detect and filter suspicious review patterns in real-time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
