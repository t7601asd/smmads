"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({ children }) {
  const [user, setUser] = useState(null);
  const [lang, setLang] = useState("en"); // "en" or "kh"
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("smm_token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const res = await axios.get("http://localhost:8000/api/users/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser(res.data);
      } catch (err) {
        localStorage.removeItem("smm_token");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-darkBg text-white flex items-center justify-center">
        <span className="text-lg font-bold tracking-widest text-accentPurple animate-pulse">
          LOADING SMM PANEL...
        </span>
      </div>
    );
  }

  // Inject user, language and setLang setter into page elements via children clones or context
  // To keep it simple, we pass it down by React clone or context if needed, 
  // but standard state inheritance works beautifully.
  return (
    <div className="min-h-screen bg-darkBg flex text-white relative">
      <Sidebar user={user} lang={lang} setLang={setLang} />
      
      <div className="flex-grow pl-64 min-h-screen flex flex-col">
        {/* Upper Header Bar */}
        <header className="h-16 border-b border-[rgba(153,135,252,0.15)] flex items-center justify-between px-8 bg-darkCard/30 backdrop-blur-md sticky top-0 z-[5]">
          <div>
            <span className="text-sm font-semibold text-gray-400">
              {lang === "en" ? "System Time: 2026" : "ម៉ោងប្រព័ន្ធ៖ ២០២៦"}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-bold text-gray-200">
              {user ? user.username : "User"}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded font-bold uppercase ${
              user && user.role === "admin" ? "bg-accentBlue text-white" : "bg-accentPurple/25 text-accentPurple"
            }`}>
              {user ? user.role : "Client"}
            </span>
          </div>
        </header>
        
        {/* Main Content Area */}
        <main className="p-8 flex-grow">
          {children}
        </main>
      </div>
    </div>
  );
}
