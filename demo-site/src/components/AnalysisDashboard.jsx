import React, { useState } from 'react';
import { useTrust } from '../context/TrustContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ChevronRight, Info, AlertTriangle, RotateCcw } from 'lucide-react';
import { Bar, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

const AnalysisDashboard = () => {
  const { metrics, calculateScore, riskLevel, recordReturn } = useTrust();
  const [showModal, setShowModal] = useState(false);

  if (!metrics) return null;

  const chartData = {
    labels: ['Dispatch', 'Return (Inv)', 'Response', 'Auth', 'Trend'],
    datasets: [
      {
        label: 'Metric Performance',
        data: [
          metrics.dispatch_rate,
          100 - metrics.return_rate,
          Math.max(0, 100 - (metrics.response_time * 10)),
          metrics.review_authenticity,
          metrics.recent_trend,
        ],
        backgroundColor: `${riskLevel.color}33`,
        borderColor: riskLevel.color,
        borderWidth: 2,
        pointBackgroundColor: riskLevel.color,
      },
    ],
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        pointLabels: { color: 'rgba(255, 255, 255, 0.5)', font: { size: 10 } },
        ticks: { display: false, count: 5 },
        suggestedMin: 0,
        suggestedMax: 100,
      },
    },
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <section style={{ margin: '4rem 0' }}>
      <div style={{ 
        background: 'var(--glass)', 
        borderRadius: '24px', 
        border: '1px solid var(--glass-border)',
        padding: '2.5rem',
        display: 'grid',
        gridTemplateColumns: '1.5fr 1fr',
        gap: '3rem',
        alignItems: 'center'
      }}>
        {/* Left: Summary */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${riskLevel.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={22} color={riskLevel.color} />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Merchant Reliability Analysis</h3>
          </div>
          
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
            Our AI analysis engine has evaluated this merchant based on historical delivery speed, return frequency, and review authenticity patterns from the platform's global dataset.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <MetricItem label="Dispatch SLA" value={`${metrics.dispatch_rate}%`} color={riskLevel.color} />
            <MetricItem label="Return Rate" value={`${metrics.return_rate}%`} color={metrics.return_rate > 10 ? '#ef4444' : '#22c55e'} />
            <MetricItem label="Response Time" value={`${metrics.response_time} days`} color="#3b82f6" />
            <MetricItem label="Authenticity" value={`${metrics.review_authenticity}%`} color="#a855f7" />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={() => setShowModal(true)}
              className="btn btn-secondary" 
              style={{ padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              Detailed Breakdown <ChevronRight size={18} />
            </button>
            <button 
              onClick={recordReturn}
              className="btn btn-secondary" 
              style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <RotateCcw size={18} /> Simulate Return
            </button>
          </div>
        </div>

        {/* Right: Chart Preview */}
        <div style={{ height: '300px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
          <Radar data={chartData} options={radarOptions} />
          {/* Overlay Score */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: '900', color: 'white' }}>{calculateScore}</div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>TrustScore</div>
          </div>
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ 
              position: 'fixed', 
              top: 0, left: 0, right: 0, bottom: 0, 
              background: 'rgba(0,0,0,0.85)', 
              zIndex: 1000, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              backdropFilter: 'blur(8px)'
            }}
            onClick={() => setShowModal(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              style={{ 
                background: '#0f172a', 
                padding: '3rem', 
                borderRadius: '32px', 
                width: '90%', 
                maxWidth: '900px',
                border: '1px solid var(--glass-border)',
                maxHeight: '90vh',
                overflowY: 'auto'
              }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '3rem' }}>
                <div>
                  <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>TrustScore Intelligence Report</h2>
                  <p style={{ color: 'var(--text-muted)' }}>Detailed algorithmic breakdown for Merchant Security verification.</p>
                </div>
                <button onClick={() => setShowModal(false)} style={{ background: 'var(--glass)', border: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '12px', cursor: 'pointer' }}>Close</button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                <div>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                    <Info size={18} color="#3b82f6" /> Factors Evaluation
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <FactorBar label="Dispatch Reliability" value={metrics.dispatch_rate} weight="30%" />
                    <FactorBar label="Return Satisfaction" value={100 - metrics.return_rate} weight="25%" />
                    <FactorBar label="Response SLA" value={Math.max(0, 100 - (metrics.response_time * 10))} weight="20%" />
                    <FactorBar label="Content Integrity" value={metrics.review_authenticity} weight="15%" />
                    <FactorBar label="Performance Trend" value={metrics.recent_trend} weight="10%" />
                  </div>
                </div>
                <div>
                  <div style={{ background: 'rgba(245, 158, 11, 0.05)', padding: '2rem', borderRadius: '20px', border: '1px solid rgba(245, 158, 11, 0.1)' }}>
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#f59e0b' }}>
                      <AlertTriangle size={18} /> Engine Notes
                    </h4>
                    <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)' }}>
                      The current {riskLevel.level.toLowerCase()} risk rating is primarily driven by {metrics.dispatch_rate < 90 ? 'dispatch SLA variances' : 'historical performance stability'}. 
                      The "Review Authenticity" score of {metrics.review_authenticity}% suggests a {metrics.review_authenticity > 90 ? 'highly genuine' : 'potentially anomalous'} feedback pattern.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const MetricItem = ({ label, value, color }) => (
  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.2rem', fontWeight: 'bold' }}>{label}</div>
    <div style={{ fontSize: '1.2rem', fontWeight: '800', color: color }}>{value}</div>
  </div>
);

const FactorBar = ({ label, value, weight }) => (
  <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
      <span style={{ color: 'rgba(255,255,255,0.8)' }}>{label} <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>(w: {weight})</span></span>
      <span style={{ fontWeight: 'bold' }}>{Math.round(value)}%</span>
    </div>
    <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        style={{ height: '100%', background: '#3b82f6', borderRadius: '3px' }}
      />
    </div>
  </div>
);

export default AnalysisDashboard;
