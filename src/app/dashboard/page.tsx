"use client";
import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function AlumniDashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Fetch the general stats (Public endpoint)
        const statsRes = await api.get('/stats/donors/');
        
        // 2. Fetch the current logged-in user's awards
        const awardsRes = await api.get('/awards/');
        
        setProfile({
          stats: statsRes.data,
          awards: awardsRes.data
        });
      } catch (err) {
        console.error("Error loading dashboard", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <p>Loading your profile...</p>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1>Welcome to your Dashboard</h1>
      
      <section style={{ marginBottom: '30px', padding: '20px', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3>University Statistics</h3>
        <p>Total Alumni: <strong>{profile?.stats?.count}</strong></p>
        <p>Total Donations Raised: <strong>KES {profile?.stats?.total_amount}</strong></p>
      </section>

      <section>
        <h3>Your Awards</h3>
        {profile?.awards?.length > 0 ? (
          <ul>
            {profile.awards.map((award: any) => (
              <li key={award.awardid}>
                <strong>{award.awardname}</strong> ({award.awardyear})
              </li>
            ))}
          </ul>
        ) : (
          <p>No awards listed yet.</p>
        )}
      </section>
    </div>
  );
}