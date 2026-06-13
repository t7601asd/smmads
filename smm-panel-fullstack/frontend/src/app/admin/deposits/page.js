"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { CreditCard, Check, Image as ImageIcon } from "lucide-react";
import GlassTable from "@/components/GlassTable";

export default function AdminDeposits() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPayments = async () => {
    const token = localStorage.getItem("smm_token");
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:8000/api/payments/admin/pending", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPayments(res.data);
    } catch (err) {
      setError("Forbidden access. Admins only.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleApprove = async (payment_id) => {
    const token = localStorage.getItem("smm_token");
    if (!token) return;
    try {
      await axios.put(`http://localhost:8000/api/payments/admin/${payment_id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchPayments();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="text-gray-400">Loading pending transfers...</div>;
  if (error) return <div className="text-red-400 font-semibold">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-accentBlue/10 text-accentBlue rounded-xl border border-accentBlue/25">
          <CreditCard size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Manual Deposits Verification</h2>
          <p className="text-sm text-gray-400">Validate manual bank transfers, ABA QR transfers, and uploaded payment slips</p>
        </div>
      </div>

      {payments.length === 0 ? (
        <div className="p-8 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl text-center text-gray-400 glass-panel">
          No pending manual deposits to verify at the moment.
        </div>
      ) : (
        <GlassTable headers={["Deposit ID", "User ID", "Amount deposited", "Gateway Method", "Transaction reference code", "Receipt Slip", "Confirmations"]}>
          {payments.map((p) => (
            <tr key={p.id} className="hover:bg-[rgba(153,135,252,0.02)] transition-all">
              <td className="px-6 py-4 text-sm font-semibold text-gray-300">#{p.id}</td>
              <td className="px-6 py-4 text-sm text-gray-400">User ID #{p.user_id}</td>
              <td className="px-6 py-4 text-sm font-extrabold text-green-400">${p.amount.toFixed(2)}</td>
              <td className="px-6 py-4 text-sm uppercase font-bold text-gray-300">{p.method}</td>
              <td className="px-6 py-4 text-sm font-mono text-gray-400">{p.transaction_id}</td>
              <td className="px-6 py-4 text-sm">
                {p.receipt_url ? (
                  <a 
                    href={`http://localhost:8000${p.receipt_url}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-accentPurple hover:text-white font-semibold transition-all text-xs"
                  >
                    <ImageIcon size={14} />
                    <span>View Slip</span>
                  </a>
                ) : (
                  <span className="text-gray-500">None</span>
                )}
              </td>
              <td className="px-6 py-4 text-sm">
                <button
                  onClick={() => handleApprove(p.id)}
                  className="bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/25 px-3 py-1.5 rounded transition-all text-xs font-bold flex items-center space-x-1"
                >
                  <Check size={12} />
                  <span>Approve & Credit</span>
                </button>
              </td>
            </tr>
          ))}
        </GlassTable>
      )}
    </div>
  );
}
