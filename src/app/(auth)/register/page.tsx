"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../lib/api';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    registration_number: '' // This must match your Django model
  });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Calls your @api_view(['POST']) register_alumni
      await api.post('/auth/register/', formData);
      alert("Registration successful! Please login.");
      router.push('/login');
    } catch (err: any) {
      alert(err.response?.data?.error || "Registration failed. Check your Reg No.");
    }
  };

  return (
    <div style={{ padding: '50px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Alumni Registration</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input 
          type="text" placeholder="Registration Number (e.g., C01/1234/2020)" 
          required
          onChange={(e) => setFormData({...formData, registration_number: e.target.value})}
          style={{ padding: '8px' }}
        />
        <input 
          type="text" placeholder="Username" 
          required
          onChange={(e) => setFormData({...formData, username: e.target.value})}
          style={{ padding: '8px' }}
        />
        <input 
          type="email" placeholder="Email" 
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          style={{ padding: '8px' }}
        />
        <input 
          type="password" placeholder="Password" 
          required
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ padding: '10px', background: 'green', color: 'white', border: 'none', cursor: 'pointer' }}>
          Register Account
        </button>
      </form>
      <p style={{ marginTop: '15px' }}>
        Already have an account? <a href="/login">Login here</a>
      </p>
    </div>
  );
}