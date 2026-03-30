"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation'; 
import api from '../../../lib/api'; 
import { useAuth } from '../../../context/AuthContext';

export default function LoginPage() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Explicitly structure the payload to avoid any hidden state artifacts
    const loginPayload = {
      username: formData.username.trim(),
      password: formData.password
    };

    try {
      // Note the trailing slash - Django is strict about this!
      const res = await api.post('/auth/login/', loginPayload);
      
      // Save tokens
      localStorage.setItem('access_token', res.data.access);
      localStorage.setItem('refresh_token', res.data.refresh);
      localStorage.setItem('is_staff', JSON.stringify(res.data.is_staff));
      localStorage.setItem('username', res.data.username);

      // Update Context
      login(res.data);

      // Redirect Logic
      if (res.data.is_staff) {
        router.push('/admin/programs');
      } else {
        // Points to your dashboard folder
        router.push('/dashboard/profile'); 
      }

    } catch (err: any) {
      console.error("Login Error Details:", err.response?.data || err.message);
      
      // Specific error message from Django if available
      const errorMsg = err.response?.data?.detail || "Login failed. Check your credentials.";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>Login</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Username" 
          required
          autoComplete="username"
          value={formData.username}
          onChange={(e) => setFormData({...formData, username: e.target.value})} 
          style={inputStyle}
        />
        <input 
          type="password" 
          placeholder="Password" 
          required
          autoComplete="current-password"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})} 
          style={inputStyle}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            ...btnStyle, 
            background: loading ? '#ccc' : '#007bff',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>
      <p style={{ marginTop: '15px', textAlign: 'center', fontSize: '14px', color: '#666' }}>
        Don't have an account? <a href="/register" style={{ color: '#007bff' }}>Register here</a>
      </p>
    </div>
  );
}

const containerStyle: React.CSSProperties = { padding: '50px', maxWidth: '400px', margin: '80px auto', background: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
const inputStyle: React.CSSProperties = { padding: '12px', borderRadius: '4px', border: '1px solid #ddd' };
const btnStyle: React.CSSProperties = { padding: '12px', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' };