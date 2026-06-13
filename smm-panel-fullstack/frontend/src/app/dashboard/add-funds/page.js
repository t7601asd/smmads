"use client";

import { useState } from "react";
import axios from "axios";
import { CreditCard, QrCode, FileText, CheckCircle, Upload } from "lucide-react";

export default function AddFunds() {
  const [method, setMethod] = useState("binance"); // "binance", "khqr", "paypal", "manual"
  const [amount, setAmount] = useState(10.0);
  const [txnId, setTxnId] = useState("");
  const [receipt, setReceipt] = useState(null);
  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDeposit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(false);

    const token = localStorage.getItem("smm_token");
    if (!token) return;

    if (amount <= 0) {
      setError("Please enter a valid deposit amount.");
      return;
    }

    try {
      setLoading(true);
      
      if (method === "manual") {
        if (!receipt) {
          setError("Please select a file of the receipt slip to upload.");
          setLoading(false);
          return;
        }
        
        // Multipart upload form data
        const formData = new FormData();
        formData.append("amount", amount);
        formData.append("method", "manual");
        formData.append("transaction_id", txnId || `MAN-${Date.now()}`);
        formData.append("receipt", receipt);

        await axios.post("http://localhost:8000/api/payments/upload-receipt", formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-tdata"
          }
        });
        setSuccess("Deposit receipt submitted successfully! Pending administrator verification.");
      } else {
        const mockTxnId = txnId || `${method.toUpperCase()}-${Math.floor(Math.random() * 10000000)}`;
        await axios.post("http://localhost:8000/api/payments/deposit", {
          amount,
          method,
          transaction_id: mockTxnId,
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSuccess(`Successfully deposited $${amount.toFixed(2)} to your wallet balance.`);
      }
      
      setAmount(10.0);
      setTxnId("");
      setReceipt(null);
    } catch (err) {
      setError(err.response?.data?.detail || "Deposit transaction failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-accentPurple/10 text-accentPurple rounded-xl border border-accentPurple/25">
          <CreditCard size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Deposit Funds</h2>
          <p className="text-sm text-gray-400">Add credit balance to buy social marketing services</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Method selector tabs */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2 px-2">Payment Gateways</span>
          <button 
            onClick={() => { setMethod("binance"); setError(""); setSuccess(""); }}
            className={`w-full p-4 rounded-xl flex items-center space-x-3 text-left border font-semibold transition-all ${
              method === "binance" 
                ? "bg-accentPurple/20 text-white border-accentPurple" 
                : "bg-darkCard/60 border-[rgba(153,135,252,0.15)] text-gray-400 hover:text-white"
            }`}
          >
            <div className="p-2 bg-darkBg/60 rounded"><CheckCircle size={16} /></div>
            <div>
              <span className="block text-sm">Binance Pay</span>
              <span className="text-[10px] text-gray-500">Automated / Instant</span>
            </div>
          </button>

          <button 
            onClick={() => { setMethod("khqr"); setError(""); setSuccess(""); }}
            className={`w-full p-4 rounded-xl flex items-center space-x-3 text-left border font-semibold transition-all ${
              method === "khqr" 
                ? "bg-accentPurple/20 text-white border-accentPurple" 
                : "bg-darkCard/60 border-[rgba(153,135,252,0.15)] text-gray-400 hover:text-white"
            }`}
          >
            <div className="p-2 bg-darkBg/60 rounded"><QrCode size={16} /></div>
            <div>
              <span className="block text-sm">ABA KHQR QR-Pay</span>
              <span className="text-[10px] text-gray-500">Fast Scan / Instant</span>
            </div>
          </button>

          <button 
            onClick={() => { setMethod("paypal"); setError(""); setSuccess(""); }}
            className={`w-full p-4 rounded-xl flex items-center space-x-3 text-left border font-semibold transition-all ${
              method === "paypal" 
                ? "bg-accentPurple/20 text-white border-accentPurple" 
                : "bg-darkCard/60 border-[rgba(153,135,252,0.15)] text-gray-400 hover:text-white"
            }`}
          >
            <div className="p-2 bg-darkBg/60 rounded"><CheckCircle size={16} /></div>
            <div>
              <span className="block text-sm">PayPal Checkout</span>
              <span className="text-[10px] text-gray-500">Global Credit Cards</span>
            </div>
          </button>

          <button 
            onClick={() => { setMethod("manual"); setError(""); setSuccess(""); }}
            className={`w-full p-4 rounded-xl flex items-center space-x-3 text-left border font-semibold transition-all ${
              method === "manual" 
                ? "bg-accentPurple/20 text-white border-accentPurple" 
                : "bg-darkCard/60 border-[rgba(153,135,252,0.15)] text-gray-400 hover:text-white"
            }`}
          >
            <div className="p-2 bg-darkBg/60 rounded"><FileText size={16} /></div>
            <div>
              <span className="block text-sm">Manual Receipt Upload</span>
              <span className="text-[10px] text-gray-500">Admin verified (10m)</span>
            </div>
          </button>
        </div>

        {/* Deposit Interactive forms */}
        <div className="lg:col-span-2 p-8 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl glass-panel">
          <form onSubmit={handleDeposit} className="space-y-6">
            <h3 className="text-xl font-bold">
              Deposit via {method === "khqr" ? "ABA KHQR" : method === "manual" ? "Receipt Upload" : method.toUpperCase()}
            </h3>

            {/* ABA QR Display block */}
            {method === "khqr" && (
              <div className="flex flex-col items-center p-6 bg-white rounded-2xl w-64 mx-auto border-4 border-accentPurple shadow-lg space-y-4">
                <span className="text-xs text-darkBg font-bold uppercase tracking-widest bg-accentPurple/10 px-3 py-1 rounded">ABA KHQR PAY</span>
                {/* Visual KHQR block */}
                <div className="w-48 h-48 bg-gradient-to-tr from-accentPurple to-accentBlue rounded-xl flex items-center justify-center p-2">
                  <div className="w-full h-full bg-white flex items-center justify-center font-bold text-darkBg text-xs border-4 border-red-500">
                    [MOCK QR CODE]
                  </div>
                </div>
                <span className="text-[10px] text-gray-500 font-bold uppercase">Merchant: SMM Panel Cambodia</span>
              </div>
            )}

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                Deposit Amount ($ USD)
              </label>
              <input
                type="number"
                required
                min={1}
                className="w-full glass-input"
                placeholder="Enter deposit amount"
                value={amount}
                onChange={(e) => setAmount(Math.max(1, parseFloat(e.target.value) || 0))}
              />
            </div>

            {method === "manual" ? (
              <>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                    Reference / Transaction ID
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full glass-input"
                    placeholder="Enter manual payment Txn ID"
                    value={txnId}
                    onChange={(e) => setTxnId(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                    Upload Bank Slip Photo
                  </label>
                  <div className="border-2 border-dashed border-[rgba(153,135,252,0.3)] rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-[rgba(153,135,252,0.02)] transition-all">
                    <Upload className="text-accentPurple mb-2" size={32} />
                    <span className="text-xs text-gray-400 font-medium">Click to select receipt file (JPG, PNG)</span>
                    <input
                      type="file"
                      required
                      accept="image/*"
                      className="hidden-input mt-4 text-xs"
                      onChange={(e) => setReceipt(e.target.files[0])}
                    />
                  </div>
                </div>
              </>
            ) : (
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                  Transaction ID / Order Code (Optional)
                </label>
                <input
                  type="text"
                  className="w-full glass-input"
                  placeholder="Enter token code or transaction reference"
                  value={txnId}
                  onChange={(e) => setTxnId(e.target.value)}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full glass-button py-3 text-sm font-bold tracking-wide uppercase"
            >
              {loading ? "Processing Deposit..." : "Submit Payment Request"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
