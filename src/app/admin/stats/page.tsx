"use client";
import { useEffect, useState } from 'react';
import api from '../../../lib/api';

interface TopDonor {
  name: string;
  total: number;
}

interface StatsData {
  count: number;
  total_amount: number;
  top_donors: TopDonor[];
}

export default function AdminStats() {
  const [stats, setStats] = useState<StatsData | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/stats/donors/');
        setStats(res.data);
      } catch (error) {
        console.error("Error loading stats:", error);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return <p style={{ padding: '20px' }}>Loading statistics...</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>Donations & Impact</h1>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', margin: '20px 0' }}>
        <div style={{ background: '#007bff', color: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>Total Alumni</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.count}</p>
        </div>
        <div style={{ background: '#28a745', color: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>Total Funds Raised</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>KES {stats.total_amount.toLocaleString()}</p>
        </div>
      </div>

      {/* Top 5 Donors Table */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginBottom: '15px', color: '#333' }}>🏆 Top 5 Donors</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
              <th style={{ padding: '10px' }}>Rank</th>
              <th style={{ padding: '10px' }}>Alumnus Name</th>
              <th style={{ padding: '10px', textAlign: 'right' }}>Total Contributed</th>
            </tr>
          </thead>
          <tbody>
            {stats.top_donors.map((donor, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>#{index + 1}</td>
                <td style={{ padding: '10px', fontWeight: '500' }}>{donor.name}</td>
                <td style={{ padding: '10px', textAlign: 'right', color: '#28a745', fontWeight: 'bold' }}>
                  KES {donor.total.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}