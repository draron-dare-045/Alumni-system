"use client";
import { useEffect, useState } from 'react';
import api from '../../../lib/api';

export default function AdminDonations() {
  const [stats, setStats] = useState<any>(null);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // FIX: Changed '/admin/donations/list/' to '/donations/' to match your backend
        const [statsRes, listRes] = await Promise.all([
          api.get('/stats/donors/'),
          api.get('/donations/') 
        ]);
        
        setStats(statsRes.data);
        setDonations(listRes.data);
      } catch (err) {
        console.error("Failed to fetch donation data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p style={{ padding: '20px' }}>Loading Financial Records...</p>;

  return (
    <div>
      <h1>Donation Statistics</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px' }}>
        <div style={{ padding: '20px', background: '#004a99', color: 'white', borderRadius: '8px' }}>
          <h4>Total Collected</h4>
          <h2 style={{ fontSize: '2rem' }}>KES {stats?.total_amount || 0}</h2>
        </div>
        <div style={{ padding: '20px', background: '#222', color: 'white', borderRadius: '8px' }}>
          <h4>Active Donors</h4>
          <h2 style={{ fontSize: '2rem' }}>{stats?.count || 0}</h2>
        </div>
      </div>

      <h3>Recent Contributions</h3>
      <div style={{ background: 'white', padding: '10px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f8f9fa', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>
              <th style={{ padding: '12px' }}>Alumnus</th>
              <th style={{ padding: '12px' }}>Amount</th>
              <th style={{ padding: '12px' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {donations.length > 0 ? (
              donations.map((d: any) => (
                // FIX: Added a unique key using donationid or index
                <tr key={d.donationid || d.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px' }}>{d.alumnus_name || d.alumni_name || "Anonymous"}</td>
                  <td style={{ padding: '12px' }}>KES {d.amount}</td>
                  <td style={{ padding: '12px' }}>
                    {d.donationdate ? new Date(d.donationdate).toLocaleDateString() : 'N/A'}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
                  No donation records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}