"use client";

export default function DashboardCard({ title, value, icon: Icon, color }) {
  const colorMap = {
    purple: "from-accentPurple/20 to-accentPurple/5 border-accentPurple/20 text-accentPurple",
    blue: "from-accentBlue/20 to-accentBlue/5 border-accentBlue/20 text-accentBlue",
    green: "from-green-500/20 to-green-500/5 border-green-500/20 text-green-400",
    red: "from-red-500/20 to-red-500/5 border-red-500/20 text-red-400",
  };

  const selectedColor = colorMap[color] || colorMap.purple;

  return (
    <div className={`p-6 bg-gradient-to-br ${selectedColor} border rounded-xl glass-panel flex items-center justify-between transition-all hover:scale-[1.02] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] duration-300`}>
      <div>
        <span className="text-sm text-gray-400 font-medium tracking-wide block uppercase">
          {title}
        </span>
        <span className="text-3xl font-extrabold mt-2 block tracking-tight">
          {value}
        </span>
      </div>
      <div className="p-3 bg-darkBg/60 rounded-lg border border-[rgba(153,135,252,0.1)]">
        <Icon size={28} />
      </div>
    </div>
  );
}
