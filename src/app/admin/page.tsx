"use client";
import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function AdminAlumniManagement() {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  // Form State including the Degree field
  const [newAlumni, setNewAlumni] = useState({ 
    registration_number: '', 
    firstname: '', 
    lastname: '', 
    email: '', 
    degree: '' // Re-added the degree field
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
      // POST to /alumni/ to create the record in SQL Server
      await api.post('/alumni/', newAlumni); 
      alert("Alumnus added successfully!");
      setNewAlumni({ registration_number: '', firstname: '', lastname: '', email: '', degree: '' });
      setShowForm(false);
      fetchAlumni();
    } catch (err) { 
      alert("Error adding record. Please check the console."); 
    }
  };

  const handleVerify = async (id: number) => {
    try {
      await api.post(`/admin/verify/${id}/`); 
      fetchAlumni();
    } catch (err) { 
      alert("Verification failed."); 
    }
  };

  if (loading) return <div style={{ padding: '20px' }}>Loading Alumni...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Alumni Management</h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          style={{ padding: '10px 20px', background: '#004a99', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {showForm ? "Close Form" : "+ Add New Alumnus"}
        </button>
      </div>

      {/* ADD ALUMNI FORM */}
      {showForm && (
        <form onSubmit={handleAddSubmit} style={{ marginBottom: '30px', background: '#fff', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Register New Alumnus</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <input 
              placeholder="Registration Number" required 
              value={newAlumni.registration_number}
              onChange={e => setNewAlumni({...newAlumni, registration_number: e.target.value})}
              style={{ padding: '8px' }}
            />
            <input 
              placeholder="First Name" required 
              value={newAlumni.firstname}
              onChange={e => setNewAlumni({...newAlumni, firstname: e.target.value})}
              style={{ padding: '8px' }}
            />
            <input 
              placeholder="Last Name" required 
              value={newAlumni.lastname}
              onChange={e => setNewAlumni({...newAlumni, lastname: e.target.value})}
              style={{ padding: '8px' }}
            />
            <input 
              placeholder="Degree (e.g. B.Sc. Computer Science)" required 
              value={newAlumni.degree}
              onChange={e => setNewAlumni({...newAlumni, degree: e.target.value})}
              style={{ padding: '8px' }}
            />
            <input 
              placeholder="Email Address" type="email"
              value={newAlumni.email}
              onChange={e => setNewAlumni({...newAlumni, email: e.target.value})}
              style={{ padding: '8px', gridColumn: 'span 2' }}
            />
          </div>
          <button type="submit" style={{ marginTop: '15px', padding: '10px 20px', background: 'green', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Save to Database
          </button>
        </form>
      )}

      {/* ALUMNI TABLE */}
      <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
        <thead>
          <tr style={{ background: '#f4f4f4', textAlign: 'left', borderBottom: '2px solid #ddd' }}>
            <th style={{ padding: '12px' }}>Reg No</th>
            <th style={{ padding: '12px' }}>Name</th>
            <th style={{ padding: '12px' }}>Degree</th>
            <th style={{ padding: '12px' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {alumni.map((p: any) => (
            <tr key={p.alumniid} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{p.registration_number}</td>
              <td style={{ padding: '12px' }}>{p.firstname} {p.lastname}</td>
              <td style={{ padding: '12px' }}>{p.degree || 'N/A'}</td>
              <td style={{ padding: '12px' }}>
                {p.isverified ? (
                  <span style={{ color: 'green', fontWeight: 'bold' }}>✅ Verified</span>
                ) : (
                  <button 
                    onClick={() => handleVerify(p.alumniid)}
                    style={{ padding: '5px 10px', cursor: 'pointer', background: '#004a99', color: 'white', border: 'none', borderRadius: '3px' }}
                  >
                    Verify Now
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}