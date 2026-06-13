"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Users, Ban, ShieldCheck } from "lucide-react";
import GlassTable from "@/components/GlassTable";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    const token = localStorage.getItem("smm_token");
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:8000/api/users/admin/list", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      setError("Forbidden access. Admins only.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleStatus = async (user_id, current_active) => {
    const token = localStorage.getItem("smm_token");
    if (!token) return;
    try {
      await axios.put(`http://localhost:8000/api/users/admin/${user_id}/status?is_active=${!current_active}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="text-gray-400">Loading user database...</div>;
  if (error) return <div className="text-red-400 font-semibold">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-accentBlue/10 text-accentBlue rounded-xl border border-accentBlue/25">
          <Users size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Manage Members</h2>
          <p className="text-sm text-gray-400">Modify balances, assign roles, and handle user status bans</p>
        </div>
      </div>

      <GlassTable headers={["User ID", "Username", "Email Address", "Wallet Balance", "Role Permissions", "Active Status", "Actions"]}>
        {users.map((u) => (
          <tr key={u.id} className="hover:bg-[rgba(153,135,252,0.02)] transition-all">
            <td className="px-6 py-4 text-sm font-semibold text-gray-300">#{u.id}</td>
            <td className="px-6 py-4 text-sm font-bold text-gray-200">{u.username}</td>
            <td className="px-6 py-4 text-sm text-gray-400">{u.email}</td>
            <td className="px-6 py-4 text-sm font-semibold text-green-400">${u.balance.toFixed(2)}</td>
            <td className="px-6 py-4 text-sm">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                u.role === "admin" ? "bg-accentBlue text-white" : "bg-darkBg text-gray-400 border border-gray-600"
              }`}>
                {u.role}
              </span>
            </td>
            <td className="px-6 py-4 text-sm">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                u.is_active ? "bg-green-500/15 text-green-400" : "bg-red-500/15 text-red-400"
              }`}>
                {u.is_active ? "Active" : "Banned"}
              </span>
            </td>
            <td className="px-6 py-4 text-sm">
              <button
                onClick={() => handleToggleStatus(u.id, u.is_active)}
                className={`p-2 rounded border transition-all flex items-center space-x-1 text-xs font-bold ${
                  u.is_active 
                    ? "bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/25" 
                    : "bg-green-500/10 border-green-500/20 text-green-400 hover:bg-green-500/25"
                }`}
              >
                {u.is_active ? <Ban size={12} /> : <ShieldCheck size={12} />}
                <span>{u.is_active ? "Ban User" : "Activate"}</span>
              </button>
            </td>
          </tr>
        ))}
      </GlassTable>
    </div>
  );
}
