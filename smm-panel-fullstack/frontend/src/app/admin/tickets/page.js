"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Ticket, CheckCircle2, MessageCircle } from "lucide-react";
import GlassTable from "@/components/GlassTable";

export default function AdminTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTickets = async () => {
    const token = localStorage.getItem("smm_token");
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:8000/api/tickets/admin/list", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTickets(res.data);
    } catch (err) {
      setError("Forbidden access. Admins only.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleUpdateStatus = async (ticket_id, status) => {
    const token = localStorage.getItem("smm_token");
    if (!token) return;
    try {
      await axios.put(`http://localhost:8000/api/tickets/admin/${ticket_id}?status=${status}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTickets();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="text-gray-400">Loading open support tickets...</div>;
  if (error) return <div className="text-red-400 font-semibold">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-accentBlue/10 text-accentBlue rounded-xl border border-accentBlue/25">
          <Ticket size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Support Desk Hub</h2>
          <p className="text-sm text-gray-400">Review, answer, and manage customer inquiries and tickets</p>
        </div>
      </div>

      {tickets.length === 0 ? (
        <div className="p-8 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl text-center text-gray-400 glass-panel">
          No support tickets created yet.
        </div>
      ) : (
        <GlassTable headers={["Ticket ID", "User ID", "Subject", "Description message detail", "Status", "Resolution Actions"]}>
          {tickets.map((t) => (
            <tr key={t.id} className="hover:bg-[rgba(153,135,252,0.02)] transition-all">
              <td className="px-6 py-4 text-sm font-semibold text-gray-300">#{t.id}</td>
              <td className="px-6 py-4 text-sm text-gray-400">User #{t.user_id}</td>
              <td className="px-6 py-4 text-sm font-bold text-gray-200">{t.subject}</td>
              <td className="px-6 py-4 text-sm text-gray-400 whitespace-pre-wrap max-w-sm">{t.message}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  t.status === "open" ? "bg-red-500/15 text-red-400" :
                  t.status === "answered" ? "bg-accentBlue/15 text-accentBlue" :
                  "bg-gray-500/15 text-gray-400"
                }`}>
                  {t.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm flex space-x-2">
                <button
                  onClick={() => handleUpdateStatus(t.id, "answered")}
                  className="bg-accentBlue/10 border border-accentBlue/20 text-accentBlue hover:bg-accentBlue/25 p-1.5 rounded transition-all text-xs font-bold flex items-center space-x-1"
                >
                  <MessageCircle size={12} />
                  <span>Answer</span>
                </button>
                <button
                  onClick={() => handleUpdateStatus(t.id, "closed")}
                  className="bg-gray-500/10 border border-gray-500/20 text-gray-400 hover:bg-gray-500/25 p-1.5 rounded transition-all text-xs font-bold flex items-center space-x-1"
                >
                  <CheckCircle2 size={12} />
                  <span>Close</span>
                </button>
              </td>
            </tr>
          ))}
        </GlassTable>
      )}
    </div>
  );
}
