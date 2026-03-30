"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function PartnershipsPage() {
  const [partnerships, setPartnerships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPartnerships = async () => {
      try {
        const res = await api.get('/admin/collaborations/');
        setPartnerships(res.data);
      } catch (err) {
        console.error("Error fetching partnerships:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPartnerships();
  }, []);

  if (loading) return <p className="p-6 text-slate-600">Loading partnership data...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-2 text-slate-800">University Partnerships</h2>
      <p className="text-slate-500 mb-8">Exploring our global collaborations and institutional projects.</p>

      {partnerships.length === 0 ? (
        <div className="bg-amber-50 p-6 rounded-lg border border-amber-100 text-amber-700">
          No active partnerships found at this time.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {partnerships.map((partner: any) => (
            <div key={partner.activityid} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">
                    {partner.activitytype || "Collaboration"}
                  </span>
                  <h3 className="text-lg font-bold text-slate-800 mt-2">
                    {partner.institution_name || "Partner Institution"}
                  </h3>
                </div>
                <span className="text-slate-400 text-sm">
                  {new Date(partner.activitydate).getFullYear()}
                </span>
              </div>
              
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                {partner.description || "Details regarding this institutional collaboration are currently being updated."}
              </p>
              
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-slate-500 text-xs italic">
                <span>📍</span> Collaborative Project
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}