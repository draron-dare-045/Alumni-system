"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function AlumnusProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/my-profile/');
        setProfile(res.data);
      } catch (err) {
        console.error("Profile Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <div style={{ padding: '20px' }}>Loading your records...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>My Alumni Profile</h2>
      
      <div style={{ background: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          
          <section>
            <h4 style={sectionTitle}>Personal Details</h4>
            <div style={infoGroup}>
              <label>Full Name</label>
              <p>{profile?.firstname} {profile?.lastname}</p>
            </div>
            <div style={infoGroup}>
              <label>Personal Email</label>
              <p>{profile?.email}</p>
            </div>
          </section>

          <section>
            <h4 style={sectionTitle}>Academic History</h4>
            <div style={infoGroup}>
              <label>Registration Number</label>
              <p>{profile?.registration_number}</p>
            </div>
            <div style={infoGroup}>
              <label>Degree & Year</label>
              <p>{profile?.degree} ({profile?.graduation_year})</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

const sectionTitle = { color: '#3498db', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '15px' };
const infoGroup = { marginBottom: '15px' };