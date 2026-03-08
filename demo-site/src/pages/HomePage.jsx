import React from 'react';
import { useTrust } from '../context/TrustContext';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const { filteredCatalog, searchQuery, loading } = useTrust();
  const [visibleItems, setVisibleItems] = React.useState(12);

  // Reset visible items when search query changes
  React.useEffect(() => {
    setVisibleItems(12);
  }, [searchQuery]);

  const displayedProducts = filteredCatalog.slice(0, visibleItems);

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '10rem 0' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Parsing 113,315 behavioral records...</h2>
        <p style={{ color: 'var(--text-muted)' }}>Calculating real-time TrustScores for massive dataset demonstration.</p>
        <div className="loader" style={{ marginTop: '2rem' }}></div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      {/* Search/Banner Area */}
      {!searchQuery && (
        <section style={{
          background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
          borderRadius: '24px',
          padding: '3rem',
          marginBottom: '3rem',
          border: '1px solid var(--glass-border)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: '800' }}>
              Shop with <span style={{ color: '#3b82f6' }}>Confidence</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', marginBottom: '1.5rem' }}>
              Every product on TrustStore is vetted by our AI-powered reliability engine.
              Real-time seller metrics, integrated performance tracking, and duplicate review detection.
            </p>
          </div>
          <div style={{
            position: 'absolute',
            right: '-50px',
            top: '-50px',
            width: '300px',
            height: '300px',
            background: 'rgba(59, 130, 246, 0.1)',
            borderRadius: '50%',
            filter: 'blur(60px)'
          }} />
        </section>
      )}

      {/* Product Grid Header */}
      {searchQuery && (
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>
            Search results for "{searchQuery}"
            <span style={{ color: 'var(--text-muted)', fontSize: '1rem', marginLeft: '1rem', fontWeight: '400' }}>
              ({filteredCatalog.length} products found)
            </span>
          </h2>
        </div>
      )}

      {/* Product Grid */}
      {displayedProducts.length > 0 ? (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {displayedProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {visibleItems < filteredCatalog.length && (
            <div style={{ textAlign: 'center', marginTop: '4rem', paddingBottom: '2rem' }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Showing {visibleItems} of {filteredCatalog.length} products
              </p>
              <button
                onClick={() => setVisibleItems(v => v + 12)}
                className="btn btn-secondary"
                style={{
                  padding: '1rem 4rem',
                  borderRadius: '100px',
                  background: 'linear-gradient(90deg, #3b82f6 0%, #2563eb 100%)',
                  border: 'none',
                  color: 'white',
                  fontWeight: '700',
                  boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.4)'
                }}
              >
                Load More Products
              </button>
            </div>
          )}
        </>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '5rem 0',
          background: 'var(--glass)',
          borderRadius: '24px',
          border: '1px solid var(--glass-border)'
        }}>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
            No products found matching your search.
          </p>
          <button
            className="btn btn-secondary"
            style={{ marginTop: '1rem' }}
            onClick={() => window.location.reload()}
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
};

const ProductCard = ({ product }) => {
  // Simple score preview for the card
  const m = product.seller.metrics;
  const score = Math.round((0.3 * m.dispatch_rate) + (0.25 * (100 - m.return_rate)) + (0.15 * m.review_authenticity) + (0.3 * m.recent_trend));

  const riskColor = score >= 80 ? '#22c55e' : (score >= 60 ? '#f59e0b' : '#ef4444');

  return (
    <motion.div
      whileHover={{ y: -8 }}
      style={{
        background: 'var(--glass)',
        borderRadius: '16px',
        border: '1px solid var(--glass-border)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'crop' }}
          />
          <div style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(8px)',
            padding: '0.4rem 0.6rem',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            border: `1px solid ${riskColor}`
          }}>
            <ShieldCheck size={14} color={riskColor} />
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'white' }}>{score}</span>
          </div>
        </div>

        <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }}>
            {product.category}
          </span>
          <h3 style={{ fontSize: '1.1rem', margin: '0.5rem 0', fontWeight: '700' }}>{product.name}</h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', marginBottom: '1rem' }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill={i < 4 ? "#f59e0b" : "transparent"} color="#f59e0b" />
            ))}
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '0.4rem' }}>(128)</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'white' }}>${product.price}</span>
            <span style={{ color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', fontWeight: '600' }}>
              View Details <ArrowRight size={16} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default HomePage;
