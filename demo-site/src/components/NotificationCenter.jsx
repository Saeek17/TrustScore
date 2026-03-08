import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, XCircle } from 'lucide-react';

const NotificationCenter = ({ notifications }) => {
  return (
    <div style={{ 
      position: 'fixed', 
      bottom: '2rem', 
      right: '2rem', 
      zIndex: 1000, 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '1rem',
      maxWidth: '350px'
    }}>
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            style={{
              padding: '1.2rem 1.5rem',
              borderRadius: '16px',
              background: 'rgba(15, 23, 42, 0.9)',
              backdropFilter: 'blur(12px)',
              border: `1px solid ${
                n.type === 'danger' ? '#ef4444' : 
                n.type === 'warning' ? '#f59e0b' : 
                n.type === 'success' ? '#22c55e' : '#3b82f6'
              }44`,
              color: 'white',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}
          >
            {n.type === 'success' && <CheckCircle size={20} color="#22c55e" />}
            {n.type === 'warning' && <AlertCircle size={20} color="#f59e0b" />}
            {n.type === 'danger' && <XCircle size={20} color="#ef4444" />}
            {n.type === 'info' && <Info size={20} color="#3b82f6" />}
            
            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{n.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default NotificationCenter;
