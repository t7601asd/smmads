"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, ShoppingCart, ListChecks, Ticket, 
  HelpCircle, CreditCard, LogOut, Settings, Users, ShieldAlert 
} from "lucide-react";

export default function Sidebar({ user, lang, setLang }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("smm_token");
    router.push("/login");
  };

  const translations = {
    en: {
      dashboard: "Dashboard",
      newOrder: "New Order",
      orders: "Orders History",
      addFunds: "Add Funds",
      support: "Support Tickets",
      api: "API Docs",
      settings: "Settings",
      adminPanel: "Admin Hub",
      users: "Manage Users",
      ordersMgmt: "All Orders",
      servicesMgmt: "Services Mgmt",
      depositsMgmt: "Deposits Mgmt",
      ticketsMgmt: "All Tickets",
      logout: "Log Out"
    },
    kh: {
      dashboard: "ផ្ទាំងគ្រប់គ្រង",
      newOrder: "កម្មង់ថ្មី",
      orders: "ប្រវត្តិកម្មង់",
      addFunds: "បញ្ចូលថវិកា",
      support: "សំបុត្រគាំទ្រ",
      api: "ឯកសារ API",
      settings: "ការកំណត់",
      adminPanel: "ផ្ទាំងគ្រប់គ្រង Admin",
      users: "គ្រប់គ្រងអ្នកប្រើប្រាស់",
      ordersMgmt: "កម្មង់ទាំងអស់",
      servicesMgmt: "សេវាកម្មទាំងអស់",
      depositsMgmt: "ការដាក់ប្រាក់ទាំងអស់",
      ticketsMgmt: "សំបុត្រទាំងអស់",
      logout: "ចាកចេញ"
    }
  };

  const t = translations[lang] || translations.en;

  const menuItems = [
    { name: t.dashboard, path: "/dashboard", icon: LayoutDashboard },
    { name: t.newOrder, path: "/dashboard/new-order", icon: ShoppingCart },
    { name: t.orders, path: "/dashboard/orders", icon: ListChecks },
    { name: t.addFunds, path: "/dashboard/add-funds", icon: CreditCard },
    { name: t.support, path: "/dashboard/support", icon: Ticket },
    { name: t.api, path: "/dashboard/api", icon: HelpCircle },
  ];

  const adminItems = [
    { name: t.users, path: "/admin/users", icon: Users },
    { name: t.ordersMgmt, path: "/admin/orders", icon: ShieldAlert },
    { name: t.servicesMgmt, path: "/admin/services", icon: Settings },
    { name: t.depositsMgmt, path: "/admin/deposits", icon: CreditCard },
    { name: t.ticketsMgmt, path: "/admin/tickets", icon: Ticket },
  ];

  return (
    <aside className="w-64 bg-darkCard border-r border-[rgba(153,135,252,0.15)] h-screen fixed flex flex-col justify-between p-4 z-10 glass-panel rounded-none">
      <div>
        {/* LOGO */}
        <div className="flex items-center space-x-2 py-4 border-b border-[rgba(153,135,252,0.15)]">
          <span className="text-xl font-bold bg-gradient-to-r from-accentPurple to-accentBlue bg-clip-text text-transparent">
            SMM Panel Pro
          </span>
          <span className="text-xs bg-accentPurple text-darkBg px-1.5 py-0.5 rounded font-bold">
            2026
          </span>
        </div>

        {/* User Balance Info */}
        {user && (
          <div className="my-4 p-3 bg-[rgba(153,135,252,0.08)] rounded-lg border border-[rgba(153,135,252,0.15)]">
            <span className="text-xs text-gray-400 font-medium block">
              {lang === "en" ? "Wallet Balance" : "សមតុល្យកាបូប"}
            </span>
            <span className="text-lg font-bold text-green-400">
              ${user.balance.toFixed(2)}
            </span>
          </div>
        )}

        {/* MENU */}
        <nav className="space-y-1 mt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  active 
                    ? "bg-accentPurple text-white" 
                    : "text-gray-400 hover:text-white hover:bg-[rgba(153,135,252,0.1)]"
                }`}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* ADMIN CONTROLS */}
        {user && user.role === "admin" && (
          <div className="mt-6 pt-6 border-t border-[rgba(153,135,252,0.15)]">
            <span className="text-xs font-bold text-accentPurple uppercase tracking-wider block mb-2 px-3">
              {t.adminPanel}
            </span>
            <nav className="space-y-1">
              {adminItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      active 
                        ? "bg-accentBlue text-white" 
                        : "text-gray-400 hover:text-white hover:bg-[rgba(60,130,240,0.1)]"
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>

      {/* Language switcher & logout */}
      <div className="space-y-4">
        {/* LANG SWITCHER */}
        <div className="flex items-center justify-between px-3">
          <span className="text-xs text-gray-400 font-medium">Lang / ភាសា</span>
          <div className="flex space-x-1 bg-[rgba(0,0,0,0.3)] p-0.5 rounded border border-[rgba(153,135,252,0.15)]">
            <button 
              onClick={() => setLang("en")} 
              className={`text-xs px-2 py-0.5 rounded ${lang === "en" ? "bg-accentPurple text-white" : "text-gray-400"}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLang("kh")} 
              className={`text-xs px-2 py-0.5 rounded ${lang === "kh" ? "bg-accentPurple text-white" : "text-gray-400"}`}
            >
              KH
            </button>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all border border-transparent hover:border-red-500/20"
        >
          <LogOut size={18} />
          <span>{t.logout}</span>
        </button>
      </div>
    </aside>
  );
}
