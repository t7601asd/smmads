"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { 
  TrendingUp, ShoppingCart, MessageSquare, CreditCard, Play 
} from "lucide-react";
import DashboardCard from "@/components/DashboardCard";
import GlassTable from "@/components/GlassTable";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ totalSpent: 0, orderCount: 0, ticketCount: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("smm_token");
      if (!token) return;

      try {
        // Get user me
        const userRes = await axios.get("http://localhost:8000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(userRes.data);

        // Get orders
        const ordersRes = await axios.get("http://localhost:8000/api/orders/my", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const myOrders = ordersRes.data;
        setOrders(myOrders);

        // Calculate stats
        const totalSpent = myOrders.reduce((sum, order) => sum + order.charge, 0);
        setStats({
          totalSpent,
          orderCount: myOrders.length,
          ticketCount: 0 // Mocked
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="text-gray-400">Loading metrics...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="p-8 bg-gradient-to-r from-accentPurple/15 to-accentBlue/10 border border-[rgba(153,135,252,0.15)] rounded-2xl glass-panel relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold tracking-tight">
            Hello, {user ? user.username : "Valued Member"}!
          </h2>
          <p className="text-gray-300 mt-2 text-sm max-w-xl">
            Welcome to SMM Panel Pro. Place new orders and track your social marketing campaigns from your active dashboard.
          </p>
        </div>
        <div className="absolute right-[5%] bottom-[-20%] w-[180px] h-[180px] bg-accentPurple/20 rounded-full filter blur-[40px] pointer-events-none" />
      </div>

      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard 
          title="Account Balance" 
          value={`$${user ? user.balance.toFixed(2) : "0.00"}`} 
          icon={CreditCard} 
          color="green" 
        />
        <DashboardCard 
          title="Total Orders" 
          value={stats.orderCount} 
          icon={ShoppingCart} 
          color="purple" 
        />
        <DashboardCard 
          title="Total Spent" 
          value={`$${stats.totalSpent.toFixed(2)}`} 
          icon={TrendingUp} 
          color="blue" 
        />
      </div>

      {/* Analytics Chart & Announcements Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-xl glass-panel">
          <h3 className="text-lg font-bold mb-4">Engagement Analytics</h3>
          {/* Custom visually-appealing pure HTML/CSS chart structure */}
          <div className="h-64 flex items-end justify-between space-x-2 pt-6 border-b border-[rgba(153,135,252,0.15)] pb-2">
            {[30, 45, 25, 60, 80, 55, 95].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center group">
                <div 
                  style={{ height: `${h}%` }}
                  className="w-full bg-gradient-to-t from-accentPurple to-accentBlue rounded-t-lg transition-all group-hover:from-accentPurple/80 group-hover:to-accentBlue/80 shadow-[0_0_15px_rgba(153,135,252,0.2)]"
                />
                <span className="text-[10px] text-gray-500 mt-2 font-medium">Day {i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-xl glass-panel flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold mb-4">Platform Announcements</h3>
            <div className="space-y-4">
              <div className="p-3 bg-darkBg/60 rounded-lg border border-[rgba(153,135,252,0.1)]">
                <span className="text-xs text-accentPurple font-bold uppercase tracking-wider block">System Update</span>
                <p className="text-xs text-gray-400 mt-1">
                  Binance Pay and local ABA PayWay KHQR integrations are fully live and instant.
                </p>
              </div>
              <div className="p-3 bg-darkBg/60 rounded-lg border border-[rgba(153,135,252,0.1)]">
                <span className="text-xs text-accentBlue font-bold uppercase tracking-wider block">Service Enhancement</span>
                <p className="text-xs text-gray-400 mt-1">
                  Facebook profile followers speed upgraded to 10k/day with zero drop rate.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[rgba(153,135,252,0.15)] text-center">
            <span className="text-xs text-gray-500 font-semibold">Version 1.0.0 Stable Build (2026)</span>
          </div>
        </div>
      </div>

      {/* Recent Orders List */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold tracking-tight">Recent Order Transactions</h3>
        
        {orders.length === 0 ? (
          <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-xl text-center text-gray-400">
            No orders placed yet. Start by ordering a new service!
          </div>
        ) : (
          <GlassTable headers={["Order ID", "Link", "Quantity", "Price Charged", "Status"]}>
            {orders.slice(0, 5).map((order) => (
              <tr key={order.id} className="hover:bg-[rgba(153,135,252,0.02)] transition-all">
                <td className="px-6 py-4 text-sm font-semibold text-gray-300">#{order.id}</td>
                <td className="px-6 py-4 text-sm text-gray-300 truncate max-w-xs">{order.link}</td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-300">{order.quantity}</td>
                <td className="px-6 py-4 text-sm font-semibold text-green-400">${order.charge.toFixed(2)}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2.5 py-0.5 rounded text-xs font-bold uppercase ${
                    order.status === "completed" ? "bg-green-500/15 text-green-400" :
                    order.status === "processing" ? "bg-accentBlue/15 text-accentBlue" :
                    "bg-yellow-500/15 text-yellow-400"
                  }`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </GlassTable>
        )}
      </div>
    </div>
  );
}
