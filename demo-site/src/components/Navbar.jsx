import React, { useState } from 'react';
import { ShoppingCart, User, Bell, Search, Home, LogOut, Settings, Package, ChevronRight, X } from 'lucide-react';
import { useTrust } from '../context/TrustContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { notifications, cart, searchQuery, setSearchQuery } = useTrust();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <nav style={{ 
      padding: '1rem 0', 
      borderBottom: '1px solid var(--glass-border)',
      position: 'sticky',
      top: 0,
      background: 'rgba(15, 23, 42, 0.95)',
      backdropFilter: 'blur(12px)',
      zIndex: 200
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to="/" style={{ textDecoration: 'none' }} onClick={() => setSearchQuery('')}>
            <h1 style={{ 
              fontSize: '1.5rem', 
              background: 'linear-gradient(45deg, #2563eb, #3b82f6)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent', 
              margin: 0,
              fontWeight: '800'
            }}>
              TrustStore
            </h1>
          </Link>

          <div style={{ 
            display: 'flex', 
            background: 'rgba(255,255,255,0.05)', 
            padding: '0.4rem 1rem', 
            borderRadius: '20px', 
            border: '1px solid var(--glass-border)',
            width: '300px',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Search size={16} color="var(--text-muted)" />
            <input 
              type="text" 
              placeholder="Search products, brands..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ background: 'none', border: 'none', color: 'white', fontSize: '0.85rem', outline: 'none', width: '100%' }}
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500' }}>
            <Home size={18} /> Home
          </Link>
          
          <Link to="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'white' }}>
            <ShoppingCart size={22} color="var(--text-muted)" />
            {cart.length > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                style={{ 
                  position: 'absolute', 
                  top: '-8px', 
                  right: '-8px', 
                  background: '#3b82f6', 
                  color: 'white', 
                  fontSize: '0.65rem', 
                  padding: '2px 6px', 
                  borderRadius: '10px', 
                  fontWeight: 'bold',
                  border: '2px solid #0f172a'
                }}>
                {cart.length}
              </motion.span>
            )}
          </Link>

          {/* Notifications Dropdown */}
          <div style={{ position: 'relative' }}>
            <motion.div 
              whileTap={{ scale: 0.95 }}
              onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
              style={{ position: 'relative', display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            >
              <Bell size={22} color={showNotifications ? 'white' : 'var(--text-muted)'} />
              {notifications.length > 0 && (
                <span style={{ position: 'absolute', top: 0, right: 0, width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%', border: '1.5px solid #0f172a' }} />
              )}
            </motion.div>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  style={{
                    position: 'absolute',
                    top: '160%',
                    right: 0,
                    width: '320px',
                    background: '#1e293b',
                    borderRadius: '16px',
                    border: '1px solid var(--glass-border)',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4)',
                    padding: '1rem',
                    zIndex: 300
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>Recent Activity</span>
                    <span style={{ fontSize: '0.75rem', color: '#3b82f6', fontWeight: '600', cursor: 'pointer' }}>Mark all read</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', maxHeight: '300px', overflowY: 'auto' }}>
                    {notifications.length > 0 ? (
                      notifications.map(n => (
                        <div key={n.id} style={{ padding: '0.8rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', borderLeft: `3px solid ${n.type === 'danger' ? '#ef4444' : '#22c55e'}` }}>
                          <p style={{ fontSize: '0.8rem', fontWeight: '500', marginBottom: '0.2rem' }}>{n.message}</p>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Just now</span>
                        </div>
                      ))
                    ) : (
                      <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        No new notifications
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile Dropdown */}
          <div style={{ position: 'relative' }}>
            <motion.div 
              whileTap={{ scale: 0.95 }}
              onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
              style={{ width: '32px', height: '32px', background: showUserMenu ? '#3b82f6' : 'linear-gradient(45deg, #1e293b, #334155)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--glass-border)', cursor: 'pointer' }}
            >
              <User size={18} color="white" />
            </motion.div>

            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  style={{
                    position: 'absolute',
                    top: '160%',
                    right: 0,
                    width: '240px',
                    background: '#1e293b',
                    borderRadius: '16px',
                    border: '1px solid var(--glass-border)',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4)',
                    padding: '0.5rem',
                    zIndex: 300
                  }}
                >
                  <div style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '0.5rem' }}>
                    <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>Demo Explorer</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>demo@trustscore.ai</div>
                  </div>
                  
                  <UserMenuItem icon={Package} label="My Orders" />
                  <UserMenuItem icon={Settings} label="Engine Settings" />
                  <UserMenuItem icon={LogOut} label="Log Out" color="#ef4444" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
};

const UserMenuItem = ({ icon: Icon, label, color = 'white' }) => (
  <motion.div 
    whileHover={{ background: 'rgba(255,255,255,0.05)' }}
    style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '0.75rem', 
      padding: '0.75rem 1rem', 
      borderRadius: '10px', 
      cursor: 'pointer',
      color: color,
      fontSize: '0.9rem',
      fontWeight: '500'
    }}
  >
    <Icon size={18} color={color} />
    {label}
  </motion.div>
);

export default Navbar;
