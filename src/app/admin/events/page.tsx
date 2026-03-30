"use client";
import { useEffect, useState } from 'react';
import api from '../../../lib/api';

interface Event {
  eventid: number;
  eventname: string;
  eventtype: string;
  eventdate: string;
  location: string;
  total_donations?: number;
}

export default function AdminEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [newEvent, setNewEvent] = useState({
    eventname: '',
    eventtype: 'Fundraiser', // Default value
    eventdate: '',
    location: ''
  });

  const fetchEvents = async () => {
    try {
      const res = await api.get('/events/');
      setEvents(res.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // POSTing to /api/events/ as defined in your Django urls.py
      await api.post('/events/', newEvent);
      setNewEvent({ eventname: '', eventtype: 'Fundraiser', eventdate: '', location: '' });
      fetchEvents(); // Refresh the list
    } catch (error) {
      console.error("Error adding event:", error);
      alert("Failed to add event. Check if all fields are filled correctly.");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '20px' }}>Manage University Events</h1>
      
      {/* ADD EVENT FORM */}
      <form onSubmit={handleAddEvent} style={{ 
        background: 'white', 
        padding: '20px', 
        borderRadius: '8px', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <h3 style={{ marginBottom: '15px' }}>Add New Event</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <input 
            placeholder="Event Name" 
            value={newEvent.eventname}
            onChange={e => setNewEvent({...newEvent, eventname: e.target.value})}
            style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />
          <select 
            value={newEvent.eventtype}
            onChange={e => setNewEvent({...newEvent, eventtype: e.target.value})}
            style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="Fundraiser">Fundraiser</option>
            <option value="Reunion">Reunion</option>
            <option value="Networking">Networking</option>
            <option value="Workshop">Workshop</option>
          </select>
          <input 
            type="date"
            value={newEvent.eventdate}
            onChange={e => setNewEvent({...newEvent, eventdate: e.target.value})}
            style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />
          <input 
            placeholder="Location" 
            value={newEvent.location}
            onChange={e => setNewEvent({...newEvent, location: e.target.value})}
            style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />
        </div>
        <button type="submit" style={{ 
          marginTop: '15px', 
          padding: '10px 30px', 
          background: '#007bff', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: 'pointer',
          fontWeight: 'bold'
        }}>
          Create Event
        </button>
      </form>

      {/* EVENTS LIST */}
      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f8f9fa', textAlign: 'left', borderBottom: '2px solid #eee' }}>
              <th style={{ padding: '15px' }}>Event Name</th>
              <th style={{ padding: '15px' }}>Type</th>
              <th style={{ padding: '15px' }}>Date</th>
              <th style={{ padding: '15px' }}>Location</th>
              <th style={{ padding: '15px' }}>Donations</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr key={e.eventid} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px' }}><strong>{e.eventname}</strong></td>
                <td style={{ padding: '15px' }}>{e.eventtype}</td>
                <td style={{ padding: '15px' }}>{new Date(e.eventdate).toLocaleDateString()}</td>
                <td style={{ padding: '15px' }}>{e.location}</td>
                <td style={{ padding: '15px', color: 'green' }}>KES {e.total_donations?.toLocaleString() || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}