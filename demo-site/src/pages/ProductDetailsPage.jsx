import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTrust } from '../context/TrustContext';
import ProductHero from '../components/ProductHero';
import AnalysisDashboard from '../components/AnalysisDashboard';
import Reviews from '../components/Reviews';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { setSelectedProductId, catalog, loading } = useTrust();

  useEffect(() => {
    setSelectedProductId(id);
  }, [id, setSelectedProductId]);

  const product = catalog.find(p => String(p.id) === String(id));

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 0' }}>
        <h2>Loading product analysis...</h2>
      </div>
    );
  }

  if (!product) return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h2>Product not found.</h2>
      <p>ID: {id}</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );

  return (
    <div className="product-details">
      <div className="container" style={{ paddingTop: '2rem' }}>
        <ProductHero product={product} />
        <AnalysisDashboard />
        <Reviews />
      </div>
    </div>
  );
};

export default ProductDetailsPage;
