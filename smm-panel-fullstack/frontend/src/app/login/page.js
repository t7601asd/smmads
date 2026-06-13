"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Lock, User } from "lucide-react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/api/users/login", {
        username,
        password,
      });
      localStorage.setItem("smm_token", res.data.access_token);
      router.push("/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid login credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-white flex items-center justify-center relative px-6 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] bg-accentPurple/10 rounded-full filter blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[350px] h-[350px] bg-accentBlue/10 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="w-full max-w-md p-8 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl glass-panel relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-accentPurple to-accentBlue bg-clip-text text-transparent">
            Welcome Back
          </h2>
          <p className="text-sm text-gray-400 mt-2">Log in to manage your SMM orders</p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/35 rounded-lg text-red-400 text-sm mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 text-gray-500" size={16} />
              <input
                type="text"
                required
                className="w-full glass-input pl-10"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-gray-500" size={16} />
              <input
                type="password"
                required
                className="w-full glass-input pl-10"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full glass-button py-3 text-sm font-semibold tracking-wide flex items-center justify-center space-x-2"
          >
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <Link href="/register" className="text-accentPurple hover:text-white font-semibold transition-all">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
