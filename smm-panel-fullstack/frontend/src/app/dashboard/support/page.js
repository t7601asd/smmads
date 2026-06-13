"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Ticket, Send } from "lucide-react";
import GlassTable from "@/components/GlassTable";

export default function SupportTickets() {
  const [tickets, setTickets] = useState([]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchTickets = async () => {
    const token = localStorage.getItem("smm_token");
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:8000/api/tickets/my", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTickets(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const token = localStorage.getItem("smm_token");
    if (!token) return;

    try {
      await axios.post("http://localhost:8000/api/tickets/", {
        subject,
        message
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess("Ticket submitted successfully! Admin will respond shortly.");
      setSubject("");
      setMessage("");
      fetchTickets();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create support ticket.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-accentPurple/10 text-accentPurple rounded-xl border border-accentPurple/25">
          <Ticket size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Support Tickets</h2>
          <p className="text-sm text-gray-400">Open a case for order cancellation, custom API setups, or payment issues</p>
        </div>
      </div>

      {error && <div className="p-4 bg-red-500/10 border border-red-500/35 text-red-400 rounded-lg text-sm">{error}</div>}
      {success && <div className="p-4 bg-green-500/10 border border-green-500/35 text-green-400 rounded-lg text-sm">{success}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create Ticket Form */}
        <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl glass-panel">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg font-bold">Open New Ticket</h3>
            
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Subject</label>
              <input 
                type="text"
                required
                className="w-full glass-input"
                placeholder="e.g., Payment Not Deposited"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Message</label>
              <textarea 
                required
                rows={4}
                className="w-full glass-input"
                placeholder="Describe your issue details here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full glass-button py-2.5 text-sm flex items-center justify-center space-x-2 font-bold tracking-wide"
            >
              <span>Submit Ticket</span>
              <Send size={14} />
            </button>
          </form>
        </div>

        {/* Existing Tickets List */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold">Your Tickets</h3>
          {fetching ? (
            <div className="text-gray-400">Loading cases...</div>
          ) : tickets.length === 0 ? (
            <div className="p-8 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl text-center text-gray-400 glass-panel">
              No tickets opened yet.
            </div>
          ) : (
            <GlassTable headers={["Ticket ID", "Subject", "Message", "Status", "Date"]}>
              {tickets.map((t) => (
                <tr key={t.id} className="hover:bg-[rgba(153,135,252,0.02)] transition-all">
                  <td className="px-6 py-4 text-sm font-semibold text-gray-300">#{t.id}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-300">{t.subject}</td>
                  <td className="px-6 py-4 text-sm text-gray-400 truncate max-w-xs">{t.message}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      t.status === "open" ? "bg-red-500/15 text-red-400" :
                      t.status === "answered" ? "bg-accentBlue/15 text-accentBlue" :
                      "bg-gray-500/15 text-gray-400"
                    }`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-500">
                    {new Date(t.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </GlassTable>
          )}
        </div>
      </div>
    </div>
  );
}
