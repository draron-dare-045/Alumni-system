"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function AlumniPrograms() {
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    api.get('/programs/').then(res => setPrograms(res.data)).catch(console.error);
  }, []);

  const cardStyle = {
    background: '#fff',
    padding: '16px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>Academic & Alumni Programs</h2>
      <div style={{ display: 'grid', gap: '15px' }}>
        {programs.map((prog: any) => (
          <div key={prog.programid} style={{ ...cardStyle, borderLeft: '5px solid #3498db' }}>
            <h3 style={{ color: '#2980b9' }}>{prog.programname}</h3>
            <p>{prog.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}