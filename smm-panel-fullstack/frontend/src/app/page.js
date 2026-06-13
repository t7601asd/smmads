"use client";

import Link from "next/link";
import { ShoppingBag, ShieldCheck, Zap, Globe, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-darkBg text-white relative overflow-hidden flex flex-col justify-between">
      {/* Background Decorative Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-accentPurple/15 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-accentBlue/15 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Header / Navbar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-10">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-extrabold bg-gradient-to-r from-accentPurple to-accentBlue bg-clip-text text-transparent">
            SMM Panel Pro
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/login" className="text-gray-300 hover:text-white font-semibold transition-all">
            Login
          </Link>
          <Link href="/register" className="glass-button text-sm px-5 py-2">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center justify-center text-center z-10 flex-grow">
        <span className="px-4 py-1.5 bg-accentPurple/10 border border-accentPurple/25 rounded-full text-xs font-semibold text-accentPurple tracking-widest uppercase mb-6 animate-pulse">
          🚀 Next-Gen Social Marketing Reseller
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight max-w-4xl">
          Supercharge Your Social Presence{" "}
          <span className="bg-gradient-to-r from-accentPurple to-accentBlue bg-clip-text text-transparent">
            Instantly
          </span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed">
          Provide automated, high-quality, and non-drop promotional services for Facebook, Instagram, TikTok, and YouTube. Boost engagement with wholesale API rates.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <Link href="/register" className="glass-button px-8 py-4 text-base flex items-center justify-center space-x-2">
            <span>Create Account</span>
            <ArrowRight size={18} />
          </Link>
          <Link 
            href="/login" 
            className="px-8 py-4 bg-darkCard border border-[rgba(153,135,252,0.25)] rounded-lg font-semibold hover:bg-[rgba(153,135,252,0.1)] transition-all flex items-center justify-center"
          >
            Access Dashboard
          </Link>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-20 w-full max-w-6xl">
          <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.1)] rounded-xl glass-panel text-left">
            <div className="p-3 bg-accentPurple/10 text-accentPurple rounded-lg w-max mb-4">
              <Zap size={24} />
            </div>
            <h3 className="text-lg font-bold">Instant Delivery</h3>
            <p className="mt-2 text-sm text-gray-400">
              Orders are pushed to upstream SMM APIs automatically and delivered within minutes.
            </p>
          </div>

          <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.1)] rounded-xl glass-panel text-left">
            <div className="p-3 bg-accentBlue/10 text-accentBlue rounded-lg w-max mb-4">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg font-bold">Stable & Safe</h3>
            <p className="mt-2 text-sm text-gray-400">
              Non-drop algorithms ensuring lifetime guarantees on subscribers and followers.
            </p>
          </div>

          <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.1)] rounded-xl glass-panel text-left">
            <div className="p-3 bg-green-500/10 text-green-400 rounded-lg w-max mb-4">
              <ShoppingBag size={24} />
            </div>
            <h3 className="text-lg font-bold">Bulk SMM Rates</h3>
            <p className="mt-2 text-sm text-gray-400">
              Extremely cheap pricing plans starting at only $0.05 per 1,000 views.
            </p>
          </div>

          <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.1)] rounded-xl glass-panel text-left">
            <div className="p-3 bg-red-500/10 text-red-400 rounded-lg w-max mb-4">
              <Globe size={24} />
            </div>
            <h3 className="text-lg font-bold">Multi-Currency QR</h3>
            <p className="mt-2 text-sm text-gray-400">
              Full support for Binance Pay, local Khmer KHQR payments (ABA & Acleda), and PayPal.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[rgba(153,135,252,0.15)] bg-darkBg/80 py-6 z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <span>&copy; 2026 SMM Panel Pro. All rights reserved. Built with Next.js & FastAPI.</span>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="https://smmlarge.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all">
              Powered by SmmLarge.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
