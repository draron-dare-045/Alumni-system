"use client";
import { useEffect, useState } from 'react';
import api from '../../../lib/api';

interface Institution {
  institutionid: number;
  institutionname: string;
  country: string;
  institutiontype: string;
}

interface Collaboration {
  collaborationid: number;
  institution_name: string;
  activityname: string;
  activitydate: string;
  description: string;
}

export default function AdminPartnerships() {
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [collaborations, setCollaborations] = useState<Collaboration[]>([]);
  
  // Form States
  const [newInst, setNewInst] = useState({ institutionname: '', country: '', institutiontype: 'University' });
  const [newCollab, setNewCollab] = useState({ institutionid: '', activityname: '', activitydate: '', description: '' });

  const fetchData = async () => {
    try {
      const [instRes, collabRes] = await Promise.all([
        api.get('/admin/institutions/'),
        api.get('/admin/collaborations/')
      ]);
      setInstitutions(instRes.data);
      setCollaborations(collabRes.data);
    } catch (err) {
      console.error("Failed to fetch partnership data", err);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleAddInstitution = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/institutions/', newInst);
      setNewInst({ institutionname: '', country: '', institutiontype: 'University' });
      fetchData();
    } catch (err) { alert("Error adding institution"); }
  };

  const handleAddCollaboration = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/collaborations/', newCollab);
      setNewCollab({ institutionid: '', activityname: '', activitydate: '', description: '' });
      fetchData();
    } catch (err) { alert("Error adding collaboration. Ensure an institution is selected."); }
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ color: '#2c3e50', marginBottom: '30px' }}>Global Partnerships & Collaborations</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '30px' }}>
        
        {/* LEFT COLUMN: INSTITUTIONS */}
        <div>
          <section style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
            <h3 style={{ marginTop: 0 }}>Add Partner Institution</h3>
            <form onSubmit={handleAddInstitution} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input placeholder="Institution Name" value={newInst.institutionname} onChange={e => setNewInst({...newInst, institutionname: e.target.value})} style={inputStyle} required />
              <input placeholder="Country" value={newInst.country} onChange={e => setNewInst({...newInst, country: e.target.value})} style={inputStyle} required />
              <select value={newInst.institutiontype} onChange={e => setNewInst({...newInst, institutiontype: e.target.value})} style={inputStyle}>
                <option value="University">University</option>
                <option value="Corporate">Corporate</option>
                <option value="NGO">NGO</option>
                <option value="Government">Government</option>
              </select>
              <button type="submit" style={btnStyle}>Register Institution</button>
            </form>
          </section>

          <section style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3>Registered Partners</h3>
            {institutions.map(inst => (
              <div key={inst.institutionid} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
                <strong>{inst.institutionname}</strong> <br />
                <small style={{ color: '#666' }}>{inst.country} • {inst.institutiontype}</small>
              </div>
            ))}
          </section>
        </div>

        {/* RIGHT COLUMN: COLLABORATIONS */}
        <div>
          <section style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
            <h3 style={{ marginTop: 0 }}>Log New Collaboration Activity</h3>
            <form onSubmit={handleAddCollaboration} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <select 
                value={newCollab.institutionid} 
                onChange={e => setNewCollab({...newCollab, institutionid: e.target.value})} 
                style={inputStyle} 
                required
              >
                <option value="">Select Partner Institution</option>
                {institutions.map(i => <option key={i.institutionid} value={i.institutionid}>{i.institutionname}</option>)}
              </select>
              <input placeholder="Activity Name (e.g. Research MOU)" value={newCollab.activityname} onChange={e => setNewCollab({...newCollab, activityname: e.target.value})} style={inputStyle} required />
              <input type="date" value={newCollab.activitydate} onChange={e => setNewCollab({...newCollab, activitydate: e.target.value})} style={inputStyle} required />
              <textarea placeholder="Brief Description" value={newCollab.description} onChange={e => setNewCollab({...newCollab, description: e.target.value})} style={{...inputStyle, gridColumn: 'span 2', height: '60px'}} />
              <button type="submit" style={{...btnStyle, gridColumn: 'span 2', background: '#2c3e50'}}>Log Collaboration</button>
            </form>
          </section>

          <section style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3>Active Collaboration Logs</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left' }}>
                  <th style={{ padding: '10px' }}>Partner</th>
                  <th style={{ padding: '10px' }}>Activity</th>
                  <th style={{ padding: '10px' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {collaborations.map(collab => (
                  <tr key={collab.collaborationid} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px' }}><strong>{collab.institution_name}</strong></td>
                    <td style={{ padding: '10px' }}>{collab.activityname}</td>
                    <td style={{ padding: '10px' }}>{new Date(collab.activitydate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>

      </div>
    </div>
  );
}

const inputStyle = { padding: '10px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px' };
const btnStyle = { padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' };