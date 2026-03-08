import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const TrustContext = createContext();

export const TrustProvider = ({ children }) => {
  const [catalog, setCatalog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState([]);

  // Local state for seller metrics (allows real-time mutation/simulation)
  const [activeSellerMetrics, setActiveSellerMetrics] = useState(null);
  const [activeReviews, setActiveReviews] = useState([]);

  // Fetch massive catalog asynchronously
  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        setLoading(true);
        const response = await fetch('/data/catalog.json');
        if (!response.ok) throw new Error('Failed to fetch catalog');
        const data = await response.json();
        setCatalog(data);
      } catch (error) {
        console.error('Error loading catalog:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  // Computed filtered catalog
  const filteredCatalog = useMemo(() => {
    if (loading) return [];
    if (!searchQuery.trim()) return catalog;
    const query = searchQuery.toLowerCase();
    return catalog.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.seller.seller_id.toLowerCase().includes(query)
    );
  }, [searchQuery, catalog, loading]);

  // When a product is selected, initialize its seller metrics
  useEffect(() => {
    if (selectedProductId && catalog.length > 0) {
      const product = catalog.find(p => String(p.id) === String(selectedProductId));
      if (product) {
        setActiveSellerMetrics(product.seller?.metrics || null);

        // Transform incoming reviews into consistent object format if they aren't already
        const formattedReviews = (product.reviews || []).map(r =>
          typeof r === 'string' ? { id: Math.random(), text: r, type: 'verified' } : r
        );
        setActiveReviews(formattedReviews);
      }
    }
  }, [selectedProductId, catalog]);

  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  const calculateScore = useMemo(() => {
    if (!activeSellerMetrics) return 0;
    const m = {
      dispatch_rate: 100,
      return_rate: 0,
      response_time: 0,
      review_authenticity: 100,
      recent_trend: 100,
      ...activeSellerMetrics
    };
    const responseScore = Math.max(0, 100 - (m.response_time * 10));
    const score = (
      (0.30 * m.dispatch_rate) +
      (0.25 * (100 - m.return_rate)) +
      (0.20 * responseScore) +
      (0.15 * m.review_authenticity) +
      (0.10 * m.recent_trend)
    );
    return Math.round(score);
  }, [activeSellerMetrics]);

  const riskLevel = useMemo(() => {
    const score = calculateScore;
    if (score >= 80) return { level: 'Low', color: '#22c55e' };
    if (score >= 60) return { level: 'Medium', color: '#f59e0b' };
    return { level: 'High', color: '#ef4444' };
  }, [calculateScore]);

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
    addNotification(`Added ${product.name} to cart.`, "success");
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(p => String(p.id) !== String(id)));
  };

  const recordReturn = () => {
    setActiveSellerMetrics(prev => ({
      ...prev,
      return_rate: Math.min(100, prev.return_rate + 4),
      recent_trend: Math.max(0, prev.recent_trend - 5)
    }));
    addNotification("Item returned. Seller's Return Rate increased.", "warning");
  };

  const addReview = (text) => {
    // Check for fake reviews by comparing against existing review texts
    const isFake = activeReviews.some(r => r.text === text);
    const newReview = {
      id: Date.now(),
      text,
      type: isFake ? 'suspicious' : 'verified',
      timestamp: 'Just now'
    };

    setActiveReviews(prev => [newReview, ...prev]);

    setActiveSellerMetrics(prev => {
      if (!prev) return null;
      return {
        ...prev,
        review_authenticity: isFake ? Math.max(0, prev.review_authenticity - 15) : Math.min(100, prev.review_authenticity + 1)
      };
    });

    if (isFake) {
      addNotification("Duplicate review detected by AI! Seller's Authenticity score dropped.", "danger");
    } else {
      addNotification("Review posted successfully.", "success");
    }
  };

  return (
    <TrustContext.Provider value={{
      catalog,
      loading,
      filteredCatalog,
      searchQuery,
      setSearchQuery,
      cart,
      addToCart,
      removeFromCart,
      selectedProductId,
      setSelectedProductId,
      metrics: activeSellerMetrics,
      reviewTexts: activeReviews,
      calculateScore,
      riskLevel,
      recordReturn,
      addReview,
      notifications
    }}>
      {children}
    </TrustContext.Provider>
  );
};

export const useTrust = () => useContext(TrustContext);
