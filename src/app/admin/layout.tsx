"use client";
import React from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { usePathname } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { logout } = useAuth();
  const pathname = usePathname();

  // Helper to highlight active links
  const isActive = (path: string) => pathname === path;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar Navigation */}
      <aside style={{ 
        width: '260px', 
        background: '#1a1a1a', 
        color: 'white', 
        padding: '30px 20px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '2px 0 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.4rem', borderBottom: '1px solid #333', paddingBottom: '15px' }}>
          Admin Panel
        </h2>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '30px', flex: 1 }}>
          <Link href="/admin" style={getLinkStyle(isActive('/admin'))}>
            👥 Alumni Management
          </Link>
          <Link href="/admin/programs" style={getLinkStyle(isActive('/admin/programs'))}>
            🎓 Programs
          </Link>
          <Link href="/admin/events" style={getLinkStyle(isActive('/admin/events'))}>
            📅 Events
          </Link>
          
          {/* NEW PARTNERSHIPS LINK */}
          <Link href="/admin/partnerships" style={getLinkStyle(isActive('/admin/partnerships'))}>
            🤝 Partnerships
          </Link>

          <Link href="/admin/donations" style={getLinkStyle(isActive('/admin/donations'))}>
            💰 Donations & Stats
          </Link>
        </nav>

        <button 
          onClick={logout} 
          style={{ 
            marginTop: 'auto', 
            background: '#e74c3c', 
            color: 'white', 
            border: 'none', 
            padding: '12px', 
            borderRadius: '6px',
            cursor: 'pointer', 
            width: '100%',
            fontWeight: 'bold',
            transition: 'background 0.3s'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = '#c0392b'}
          onMouseOut={(e) => e.currentTarget.style.background = '#e74c3c'}
        >
          Logout
        </button>
      </aside>

      <main style={{ flex: 1, padding: '40px', background: '#f4f7f6', overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  );
}

// Inline styling helper
const getLinkStyle = (active: boolean): React.CSSProperties => ({
  padding: '12px 15px',
  borderRadius: '8px',
  textDecoration: 'none',
  color: active ? '#ffffff' : '#a0a0a0',
  background: active ? '#3498db' : 'transparent',
  display: 'block',
  fontSize: '15px',
  transition: 'all 0.2s ease',
  fontWeight: active ? '600' : '400',
});