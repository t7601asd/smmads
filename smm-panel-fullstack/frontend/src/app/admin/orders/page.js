"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { ListChecks } from "lucide-react";
import GlassTable from "@/components/GlassTable";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    const token = localStorage.getItem("smm_token");
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:8000/api/orders/admin/list", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    } catch (err) {
      setError("Forbidden access. Admins only.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (order_id, status) => {
    const token = localStorage.getItem("smm_token");
    if (!token) return;
    try {
      await axios.put(`http://localhost:8000/api/orders/admin/${order_id}/status?status=${status}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="text-gray-400">Loading order logs...</div>;
  if (error) return <div className="text-red-400 font-semibold">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-accentBlue/10 text-accentBlue rounded-xl border border-accentBlue/25">
          <ListChecks size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Order Management</h2>
          <p className="text-sm text-gray-400">View wholesale order tracking and force status completions/refunds</p>
        </div>
      </div>

      <GlassTable headers={["Order ID", "User ID", "Target Link", "Quantity", "Charge", "Provider ID", "Status", "Quick Actions"]}>
        {orders.map((o) => (
          <tr key={o.id} className="hover:bg-[rgba(153,135,252,0.02)] transition-all">
            <td className="px-6 py-4 text-sm font-semibold text-gray-300">#{o.id}</td>
            <td className="px-6 py-4 text-sm text-gray-400">User #{o.user_id}</td>
            <td className="px-6 py-4 text-sm text-gray-300 truncate max-w-xs">
              <a href={o.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {o.link}
              </a>
            </td>
            <td className="px-6 py-4 text-sm font-semibold text-gray-300">{o.quantity}</td>
            <td className="px-6 py-4 text-sm font-bold text-green-400">${o.charge.toFixed(4)}</td>
            <td className="px-6 py-4 text-sm text-gray-500 font-mono">{o.provider_order_id || "N/A"}</td>
            <td className="px-6 py-4 text-sm">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                o.status === "completed" ? "bg-green-500/15 text-green-400" :
                o.status === "processing" ? "bg-accentBlue/15 text-accentBlue" :
                o.status === "pending" ? "bg-yellow-500/15 text-yellow-400" :
                "bg-red-500/15 text-red-400"
              }`}>
                {o.status}
              </span>
            </td>
            <td className="px-6 py-4 text-sm flex space-x-2">
              <select
                className="bg-darkBg text-white border border-[rgba(153,135,252,0.25)] rounded text-xs p-1"
                value={o.status}
                onChange={(e) => handleUpdateStatus(o.id, e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancel (Refund)</option>
                <option value="refunded">Refunded</option>
                <option value="failed">Failed</option>
              </select>
            </td>
          </tr>
        ))}
      </GlassTable>
    </div>
  );
}
