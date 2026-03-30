"use client";
import { useEffect, useState } from 'react';
import api from '../../../lib/api';

// Matches your Django Model and Serializer exactly
interface Program {
  programid: number;
  programname: string;
  description: string;
}

export default function AdminPrograms() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [newProgram, setNewProgram] = useState({ programname: '', description: '' });

  const fetchPrograms = async () => {
    setLoading(true);
    try {
      // FIX: Ensure the path matches the 'api/' prefix defined in your Django urls.py
      const res = await api.get('/programs/'); 
      
      console.log("API Response:", res.data);

      // Handle both direct arrays and DRF paginated 'results'
      const data = Array.isArray(res.data) ? res.data : res.data.results;
      
      if (data) {
        setPrograms(data);
      }
    } catch (error) {
      console.error("Error fetching programs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchPrograms(); 
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // POST to the same endpoint as GET
      await api.post('/programs/', newProgram);
      setNewProgram({ programname: '', description: '' });
      fetchPrograms(); // Refresh the list
    } catch (error) {
      console.error("Error adding program:", error);
      alert("Failed to add program. Check console for details.");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ color: '#333', marginBottom: '20px' }}>University Programs Dashboard</h1>
      
      {/* Add Form */}
      <form onSubmit={handleAdd} style={{ marginBottom: '30px', padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginBottom: '15px' }}>Create New Program</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            placeholder="Program Name" 
            value={newProgram.programname}
            onChange={e => setNewProgram({...newProgram, programname: e.target.value})}
            style={{ flex: 1, padding: '12px', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />
          <input 
            placeholder="Description" 
            value={newProgram.description}
            onChange={e => setNewProgram({...newProgram, description: e.target.value})}
            style={{ flex: 2, padding: '12px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button type="submit" style={{ padding: '10px 25px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Add Program
          </button>
        </div>
      </form>

      {/* Programs List */}
      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>Loading programs...</div>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {programs.length > 0 ? (
              programs.map((p: Program) => (
                <li key={p.programid} style={{ padding: '15px 20px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ fontSize: '1.1rem', color: '#2c3e50' }}>{p.programname}</strong>
                    <p style={{ margin: '5px 0 0', color: '#7f8c8d' }}>{p.description || "No description provided."}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ display: 'block', fontSize: '12px', color: '#bdc3c7' }}>ID: {p.programid}</span>
                  </div>
                </li>
              ))
            ) : (
              <li style={{ padding: '40px', textAlign: 'center', color: '#95a5a6' }}>
                No programs found. Check if the database table <code>Alumniprograms</code> is populated.
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}