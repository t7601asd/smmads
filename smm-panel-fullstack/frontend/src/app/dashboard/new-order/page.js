"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { ShoppingCart } from "lucide-react";

export default function NewOrder() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [filteredServices, setFilteredServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  
  const [link, setLink] = useState("");
  const [quantity, setQuantity] = useState(100);
  const [charge, setCharge] = useState(0.0);
  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/services");
        setServices(res.data);
        
        // Extract unique categories
        const uniqueCategories = [...new Set(res.data.map(s => s.category))];
        setCategories(uniqueCategories);
        if (uniqueCategories.length > 0) {
          setSelectedCategory(uniqueCategories[0]);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchServices();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const filtered = services.filter(s => s.category === selectedCategory);
      setFilteredServices(filtered);
      if (filtered.length > 0) {
        setSelectedService(filtered[0]);
      }
    }
  }, [selectedCategory, services]);

  useEffect(() => {
    if (selectedService) {
      const calculated = (selectedService.rate / 1000.0) * quantity;
      setCharge(calculated);
    } else {
      setCharge(0.0);
    }
  }, [quantity, selectedService]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const token = localStorage.getItem("smm_token");
    if (!token) return;

    if (!selectedService) {
      setError("Please select a service.");
      setLoading(false);
      return;
    }

    try {
      await axios.post("http://localhost:8000/api/orders/", {
        service_id: selectedService.id,
        link,
        quantity: parseInt(quantity)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess("Order placed successfully! Funds deducted from wallet.");
      setLink("");
      setQuantity(100);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to submit order. Check balance/limits.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-accentPurple/10 text-accentPurple rounded-xl border border-accentPurple/25">
          <ShoppingCart size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Place New Order</h2>
          <p className="text-sm text-gray-400">Get automated marketing promotions instantly</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/35 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-500/10 border border-green-500/35 rounded-lg text-green-400 text-sm animate-pulse">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-8 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl glass-panel space-y-6">
        {/* Category selector */}
        <div>
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
            Category
          </label>
          <select 
            className="w-full glass-input"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat, idx) => (
              <option key={idx} value={cat} className="bg-darkBg text-white">{cat}</option>
            ))}
          </select>
        </div>

        {/* Service selector */}
        <div>
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
            Service Plan
          </label>
          <select 
            className="w-full glass-input"
            value={selectedService ? selectedService.id : ""}
            onChange={(e) => {
              const sObj = filteredServices.find(s => s.id === parseInt(e.target.value));
              setSelectedService(sObj);
            }}
          >
            {filteredServices.map((s) => (
              <option key={s.id} value={s.id} className="bg-darkBg text-white">
                {s.name} - ${s.rate.toFixed(2)} per 1,000
              </option>
            ))}
          </select>
        </div>

        {/* Service Description Card */}
        {selectedService && (
          <div className="p-4 bg-darkBg/60 border border-[rgba(153,135,252,0.1)] rounded-xl space-y-2">
            <span className="text-xs font-bold text-accentPurple uppercase tracking-wider block">Plan Details</span>
            <p className="text-xs text-gray-400 leading-relaxed">{selectedService.description}</p>
            <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-[rgba(153,135,252,0.1)] text-[10px] text-gray-500 uppercase tracking-wider font-bold">
              <div>Min: {selectedService.min_quantity}</div>
              <div>Max: {selectedService.max_quantity}</div>
              <div>Avg Speed: {selectedService.average_time}</div>
            </div>
          </div>
        )}

        {/* Target URL link */}
        <div>
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
            Link / Target Profile URL
          </label>
          <input
            type="url"
            required
            className="w-full glass-input"
            placeholder="https://www.facebook.com/..."
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
        </div>

        {/* Order Quantity */}
        <div>
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
            Quantity
          </label>
          <input
            type="number"
            required
            min={selectedService ? selectedService.min_quantity : 10}
            max={selectedService ? selectedService.max_quantity : 10000}
            className="w-full glass-input"
            placeholder="Enter quantity"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 0))}
          />
        </div>

        {/* Dynamic Billing Charge Info */}
        <div className="pt-4 border-t border-[rgba(153,135,252,0.15)] flex justify-between items-center">
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Cost Charged</span>
            <span className="text-2xl font-black text-green-400">${charge.toFixed(4)}</span>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="glass-button px-8 py-3.5 text-sm font-bold tracking-wide"
          >
            {loading ? "Processing Order..." : "Confirm & Pay Order"}
          </button>
        </div>
      </form>
    </div>
  );
}
