"use client";
import { useEffect, useState } from 'react';
import api from '../../../lib/api';

interface Alumnus {
  alumniid: number;
  registration_number: string;
  firstname: string;
  lastname: string;
  email: string;
  degree: string;
  isverified: boolean;
}

export default function AdminAlumniManagement() {
  const [alumni, setAlumni] = useState<Alumnus[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  const [newAlumni, setNewAlumni] = useState({ 
    registration_number: '', 
    firstname: '', 
    lastname: '', 
    email: '', 
    degree: '' 
  });

  const fetchAlumni = async () => {
    try {
      const res = await api.get('/admin/alumni/'); 
      setAlumni(res.data);
    } catch (err) { 
      console.error("Fetch error", err); 
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => { fetchAlumni(); }, []);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Using the Admin endpoint to ensure staff permissions are checked
      await api.post('/admin/alumni/', newAlumni); 
      alert("Alumnus added successfully to SQL Server!");
      setNewAlumni({ registration_number: '', firstname: '', lastname: '', email: '', degree: '' });
      setShowForm(false);
      fetchAlumni();
    } catch (err) { 
      alert("Error adding record. Check if the Registration Number is unique."); 
    }
  };

  const handleVerify = async (id: number) => {
    try {
      await api.post(`/admin/verify/${id}/`); 
      // Optimized: Update local state instead of a full re-fetch for better UX
      setAlumni(alumni.map(a => a.alumniid === id ? { ...a, isverified: true } : a));
    } catch (err) { 
      alert("Verification failed."); 
    }
  };

  if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading Alumni Database...</div>;

  return (
    <div style={{ padding: '30px', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: '#2c3e50', margin: 0 }}>Alumni Records Management</h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          style={{ 
            padding: '12px 24px', 
            background: showForm ? '#6c757d' : '#004a99', 
            color: 'white', 
            border: 'none', 
            borderRadius: '6px', 
            cursor: 'pointer',
            fontWeight: '600',
            transition: '0.3s'
          }}
        >
          {showForm ? "Cancel" : "+ Add New Alumnus"}
        </button>
      </div>

      {/* ADD ALUMNI FORM */}
      {showForm && (
        <div style={{ marginBottom: '40px', background: '#fff', padding: '25px', border: '1px solid #e1e4e8', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0, color: '#004a99' }}>Register New Entry</h3>
          <form onSubmit={handleAddSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <input 
              placeholder="Registration Number (e.g. C01/1234/2020)" required 
              value={newAlumni.registration_number}
              onChange={e => setNewAlumni({...newAlumni, registration_number: e.target.value})}
              style={inputStyle}
            />
            <input 
              placeholder="First Name" required 
              value={newAlumni.firstname}
              onChange={e => setNewAlumni({...newAlumni, firstname: e.target.value})}
              style={inputStyle}
            />
            <input 
              placeholder="Last Name" required 
              value={newAlumni.lastname}
              onChange={e => setNewAlumni({...newAlumni, lastname: e.target.value})}
              style={inputStyle}
            />
            <input 
              placeholder="Degree / Course" required 
              value={newAlumni.degree}
              onChange={e => setNewAlumni({...newAlumni, degree: e.target.value})}
              style={inputStyle}
            />
            <input 
              placeholder="Email Address" type="email"
              value={newAlumni.email}
              onChange={e => setNewAlumni({...newAlumni, email: e.target.value})}
              style={{ ...inputStyle, gridColumn: 'span 2' }}
            />
            <button type="submit" style={{ gridColumn: 'span 2', padding: '12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
              Save Record to SQL Server
            </button>
          </form>
        </div>
      )}

      {/* ALUMNI TABLE */}
      <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e1e4e8', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f8f9fa', textAlign: 'left', borderBottom: '2px solid #eee' }}>
              <th style={{ padding: '15px' }}>Reg No</th>
              <th style={{ padding: '15px' }}>Full Name</th>
              <th style={{ padding: '15px' }}>Degree</th>
              <th style={{ padding: '15px' }}>Action / Status</th>
            </tr>
          </thead>
          <tbody>
            {alumni.length === 0 ? (
              <tr><td colSpan={4} style={{ padding: '30px', textAlign: 'center', color: '#666' }}>No records found. Start by adding a new alumnus.</td></tr>
            ) : (
              alumni.map((p) => (
                <tr key={p.alumniid} style={{ borderBottom: '1px solid #f1f1f1' }}>
                  <td style={{ padding: '15px', fontFamily: 'monospace', color: '#004a99' }}>{p.registration_number}</td>
                  <td style={{ padding: '15px', fontWeight: '500' }}>{p.firstname} {p.lastname}</td>
                  <td style={{ padding: '15px', color: '#555' }}>{p.degree || 'N/A'}</td>
                  <td style={{ padding: '15px' }}>
                    {p.isverified ? (
                      <span style={{ color: '#28a745', fontWeight: 'bold', fontSize: '14px' }}>● Verified</span>
                    ) : (
                      <button 
                        onClick={() => handleVerify(p.alumniid)}
                        style={{ padding: '6px 12px', cursor: 'pointer', background: '#004a99', color: 'white', border: 'none', borderRadius: '4px', fontSize: '13px' }}
                      >
                        Verify Now
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const inputStyle = { 
  padding: '12px', 
  border: '1px solid #ced4da', 
  borderRadius: '6px', 
  fontSize: '14px', 
  outline: 'none',
  transition: 'border-color 0.2s'
};