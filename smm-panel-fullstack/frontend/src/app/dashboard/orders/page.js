"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { ListChecks } from "lucide-react";
import GlassTable from "@/components/GlassTable";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("smm_token");
      if (!token) return;

      try {
        const res = await axios.get("http://localhost:8000/api/orders/my", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return <div className="text-gray-400">Loading order logs...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-accentPurple/10 text-accentPurple rounded-xl border border-accentPurple/25">
          <ListChecks size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Order Logs</h2>
          <p className="text-sm text-gray-400">Monitor all your campaign orders and status metrics</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="p-8 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl text-center text-gray-400 glass-panel">
          You have not placed any orders yet. Click "New Order" to get started!
        </div>
      ) : (
        <GlassTable headers={["Order ID", "Date Placed", "Target Link", "Quantity", "Charge", "Status"]}>
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-[rgba(153,135,252,0.02)] transition-all">
              <td className="px-6 py-4 text-sm font-semibold text-gray-300">#{order.id}</td>
              <td className="px-6 py-4 text-sm text-gray-400">
                {new Date(order.created_at).toLocaleString()}
              </td>
              <td className="px-6 py-4 text-sm text-gray-300 truncate max-w-sm">
                <a href={order.link} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-accentPurple">
                  {order.link}
                </a>
              </td>
              <td className="px-6 py-4 text-sm font-semibold text-gray-300">{order.quantity}</td>
              <td className="px-6 py-4 text-sm font-semibold text-green-400">${order.charge.toFixed(4)}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-2.5 py-0.5 rounded text-xs font-bold uppercase ${
                  order.status === "completed" ? "bg-green-500/15 text-green-400" :
                  order.status === "processing" ? "bg-accentBlue/15 text-accentBlue" :
                  order.status === "pending" ? "bg-yellow-500/15 text-yellow-400" :
                  "bg-red-500/15 text-red-400"
                }`}>
                  {order.status}
                </span>
              </td>
            </tr>
          ))}
        </GlassTable>
      )}
    </div>
  );
}
