"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Settings, RefreshCw, Plus } from "lucide-react";
import GlassTable from "@/components/GlassTable";

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [rate, setRate] = useState(1.0);
  const [minQ, setMinQ] = useState(10);
  const [maxQ, setMaxQ] = useState(10000);
  const [desc, setDesc] = useState("");
  
  const [syncMsg, setSyncMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState("");

  const fetchServices = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/services");
      setServices(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleCreateService = async (e) => {
    e.preventDefault();
    setError("");
    setSyncMsg("");
    
    const token = localStorage.getItem("smm_token");
    if (!token) return;

    try {
      await axios.post("http://localhost:8000/api/services/", {
        category,
        name,
        rate: parseFloat(rate),
        min_quantity: parseInt(minQ),
        max_quantity: parseInt(maxQ),
        description: desc
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSyncMsg("New service created successfully!");
      setCategory("");
      setName("");
      setRate(1.0);
      setDesc("");
      fetchServices();
    } catch (err) {
      setError("Failed to create service.");
    }
  };

  const handleSyncProvider = async () => {
    setSyncing(true);
    setSyncMsg("");
    setError("");
    
    const token = localStorage.getItem("smm_token");
    if (!token) return;

    try {
      // Create SMM provider entries if not exist
      // Here we simulate API sync for Demo from Provider #1 (SmmLarge)
      const res = await axios.post("http://localhost:8000/api/services/sync-provider/1", {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSyncMsg(res.data.message);
      fetchServices();
    } catch (err) {
      setError("Wholesale SMM Provider connection failed. Please check SMM Provider ID/URL configurations.");
    } finally {
      setSyncing(false);
    }
  };

  if (loading) return <div className="text-gray-400">Loading catalog...</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-accentBlue/10 text-accentBlue rounded-xl border border-accentBlue/25">
            <Settings size={24} />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">Services Catalog</h2>
            <p className="text-sm text-gray-400">Manage client rates and synchronize plans from provider APIs</p>
          </div>
        </div>
        
        {/* Sync Button */}
        <button
          onClick={handleSyncProvider}
          disabled={syncing}
          className="glass-button px-5 py-2.5 flex items-center space-x-2 text-sm"
        >
          <RefreshCw className={syncing ? "animate-spin" : ""} size={16} />
          <span>{syncing ? "Syncing..." : "Sync Wholesale API"}</span>
        </button>
      </div>

      {error && <div className="p-4 bg-red-500/10 border border-red-500/35 rounded-lg text-red-400 text-sm">{error}</div>}
      {syncMsg && <div className="p-4 bg-green-500/10 border border-green-500/35 rounded-lg text-green-400 text-sm animate-pulse">{syncMsg}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Service Plan Form */}
        <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl glass-panel">
          <form onSubmit={handleCreateService} className="space-y-4">
            <h3 className="text-lg font-bold flex items-center space-x-2">
              <Plus size={18} />
              <span>Add Service Plan</span>
            </h3>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Category</label>
              <input 
                type="text" 
                required
                className="w-full glass-input"
                placeholder="e.g., TikTok Views"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Service Name</label>
              <input 
                type="text" 
                required
                className="w-full glass-input"
                placeholder="e.g., TikTok Instant Views"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Rate / 1k</label>
                <input 
                  type="number" 
                  step="0.01"
                  required
                  className="w-full glass-input text-xs"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Min Qty</label>
                <input 
                  type="number" 
                  required
                  className="w-full glass-input text-xs"
                  value={minQ}
                  onChange={(e) => setMinQ(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Max Qty</label>
                <input 
                  type="number" 
                  required
                  className="w-full glass-input text-xs"
                  value={maxQ}
                  onChange={(e) => setMaxQ(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Description</label>
              <textarea 
                rows={3}
                className="w-full glass-input text-xs"
                placeholder="Details about plan speed, drops, refill guarantees..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full glass-button py-2 text-sm font-bold uppercase tracking-wider"
            >
              Create Service
            </button>
          </form>
        </div>

        {/* Services Table List */}
        <div className="lg:col-span-2">
          <GlassTable headers={["ID", "Category", "Service Plan", "Rate per 1k", "Limits", "Status"]}>
            {services.map((s) => (
              <tr key={s.id} className="hover:bg-[rgba(153,135,252,0.02)] transition-all">
                <td className="px-6 py-4 text-sm font-semibold text-gray-300">#{s.id}</td>
                <td className="px-6 py-4 text-sm text-accentPurple font-bold">{s.category}</td>
                <td className="px-6 py-4 text-sm text-gray-200 font-semibold">{s.name}</td>
                <td className="px-6 py-4 text-sm text-green-400 font-extrabold">${s.rate.toFixed(2)}</td>
                <td className="px-6 py-4 text-xs text-gray-400 font-semibold">{s.min_quantity} - {s.max_quantity}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    s.is_active ? "bg-green-500/15 text-green-400" : "bg-red-500/15 text-red-400"
                  }`}>
                    {s.is_active ? "Active" : "Disabled"}
                  </span>
                </td>
              </tr>
            ))}
          </GlassTable>
        </div>
      </div>
    </div>
  );
}
