"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function AlumniEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const res = await api.get('/my-events/');
      setEvents(res.data);
    } catch (err) {
      console.error("Failed to fetch events", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleRegister = async (eventId: number) => {
    try {
      await api.post(`/join-event/${eventId}/`);
      alert("Successfully registered!");
      fetchEvents(); // Refresh list to update button state
    } catch (err) {
      alert("Registration failed or already registered.");
    }
  };

  if (loading) return <p>Loading events...</p>;

  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>Upcoming University Events</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {events.map((event: any) => (
          <div key={event.eventid} style={cardStyle}>
            <h3 style={{ margin: '0 0 10px 0' }}>{event.eventname}</h3>
            <p><strong>Date:</strong> {new Date(event.eventdate).toLocaleDateString()}</p>
            <p><strong>Location:</strong> {event.location}</p>
            <button 
              onClick={() => handleRegister(event.eventid)}
              disabled={event.is_registered}
              style={{
                ...btnStyle,
                background: event.is_registered ? '#27ae60' : '#3498db',
                cursor: event.is_registered ? 'default' : 'pointer'
              }}
            >
              {event.is_registered ? "✓ Registered" : "Register Now"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const cardStyle = { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
const btnStyle = { width: '100%', padding: '10px', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', marginTop: '10px' };