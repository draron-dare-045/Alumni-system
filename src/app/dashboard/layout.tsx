"use client";
import React from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { logout } = useAuth();
  const pathname = usePathname();

  // Updated navigation links to include Contributions and Partnerships
  const navLinks = [
    { name: '👤 Profile', path: '/dashboard/profile' },
    { name: '📅 Events', path: '/dashboard/events' },
    { name: '🎓 Programs', path: '/dashboard/programs' },
    { name: '💰 Contributions', path: '/dashboard/donations' },
    { name: '🤝 Partnerships', path: '/dashboard/partnerships' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={{ 
        background: '#1a1a1a', 
        padding: '15px 40px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        color: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
      }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
          UoN Alumni Dashboard
        </div>
        
        <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              href={link.path}
              style={{
                textDecoration: 'none',
                color: pathname === link.path ? '#3498db' : '#ecf0f1',
                fontWeight: pathname === link.path ? 'bold' : '500',
                transition: 'color 0.2s ease'
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button 
          onClick={logout} 
          style={{ 
            background: 'transparent', 
            border: '1px solid #e74c3c', 
            color: '#e74c3c', 
            padding: '6px 15px', 
            borderRadius: '4px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'all 0.2s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = '#e74c3c';
            e.currentTarget.style.color = 'white';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#e74c3c';
          }}
        >
          Logout
        </button>
      </nav>

      <main style={{ 
        flex: 1, 
        padding: '40px', 
        background: '#f8f9fa',
        overflowY: 'auto' 
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {children}
        </div>
      </main>
    </div>
  );
}