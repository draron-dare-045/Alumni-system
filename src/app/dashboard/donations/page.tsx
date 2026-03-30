"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function DonationPage() {
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [amount, setAmount] = useState('');

  const loadData = async () => {
    try {
      const res = await api.get('/stats/event-funds/');
      setSummaries(res.data);
    } catch (err) {
      console.error("Fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/donations/', {
        eventid: selectedEvent.eventid,
        amount: parseFloat(amount),
        donationdate: new Date().toISOString().split('T')[0]
      });
      alert("Contribution successful!");
      setShowModal(false);
      setAmount('');
      loadData(); // Refresh the progress bars immediately
    } catch (err) {
      alert("Error processing donation.");
    }
  };

  if (loading) return <p className="p-6">Loading initiatives...</p>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Event Fundraising</h2>
      
      <div className="grid gap-6">
        {summaries.map((item: any) => {
          const raised = Number(item.total_raised) || 0;
          const goal = Number(item.goal) || 1000000;
          const percentage = Math.min((raised / goal) * 100, 100);

          return (
            <div key={item.eventid} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex-1 w-full">
                <div className="flex justify-between mb-2">
                  <h3 className="font-bold text-slate-700">{item.eventname}</h3>
                  <span className="text-blue-600 font-bold">KES {raised.toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full transition-all duration-700" style={{ width: `${percentage}%` }}></div>
                </div>
                <p className="text-xs text-slate-400 mt-2 uppercase tracking-wider">Goal: KES {goal.toLocaleString()}</p>
              </div>

              <button 
                onClick={() => { setSelectedEvent(item); setShowModal(true); }}
                className="bg-slate-900 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-bold transition-all"
              >
                Contribute
              </button>
            </div>
          );
        })}
      </div>

      {/* Contribution Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-xl">
            <h3 className="text-xl font-bold mb-4">Support {selectedEvent?.eventname}</h3>
            <form onSubmit={handleDonate}>
              <input 
                type="number" 
                required 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount in KES"
                className="w-full border p-3 rounded-lg mb-6 text-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex gap-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 text-slate-500 font-bold">Cancel</button>
                <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold">Confirm</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}