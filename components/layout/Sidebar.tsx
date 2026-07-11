"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  TrendingUp,
  History,
  Calendar,
  Newspaper,
  Brain,
  Bot,
  Settings,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const menu = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      glow: "text-emerald-400 shadow-emerald-500/30",
    },
    {
      title: "Trade Journal",
      href: "/trades",
      icon: BookOpen,
      glow: "text-blue-400 shadow-blue-500/30",
    },
    {
      title: "Analytics",
      href: "/analytics",
      icon: BarChart3,
      glow: "text-cyan-400 shadow-cyan-500/30",
    },
    {
      title: "Performance",
      href: "/performance",
      icon: TrendingUp,
      glow: "text-green-400 shadow-green-500/30",
    },
    {
      title: "Trade Replay",
      href: "/replay",
      icon: History,
      glow: "text-orange-400 shadow-orange-500/30",
    },
    {
      title: "Economic Calendar",
      href: "/calendar",
      icon: Calendar,
      glow: "text-purple-400 shadow-purple-500/30",
    },
    {
      title: "Market News",
      href: "/news",
      icon: Newspaper,
      glow: "text-pink-400 shadow-pink-500/30",
    },
    {
      title: "Self-Mastery",
      href: "/journal",
      icon: Brain,
      glow: "text-violet-400 shadow-violet-500/30",
    },
    {
      title: "AI Coach",
      href: "/ai-coach",
      icon: Bot,
      glow: "text-teal-400 shadow-teal-500/30",
    },
  ];

  return (
    <aside className="relative w-80 min-h-screen bg-[#020817] border-r border-slate-800 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

      {/* Logo */}
      <div className="p-8 border-b border-slate-800">
        <h1 className="text-4xl font-bold">
          <span className="text-white">Empire</span>
          <span className="text-emerald-400">OS</span>
        </h1>

        <p className="text-slate-400 mt-2 text-sm">
          Trading Operating System
        </p>
      </div>

      {/* Navigation */}
      <nav className="p-6 space-y-3">

        {menu.map((item) => {
          const Icon = item.icon;

          const active =
            pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                group
                flex
                items-center
                gap-4
                p-4
                rounded-2xl
                border
                transition-all
                duration-300
                ${
                  active
                    ? "bg-slate-900/80 border-slate-700 shadow-lg"
                    : "border-transparent hover:bg-slate-900/60 hover:border-slate-800"
                }
              `}
            >
              <div
                className={`
                  flex
                  items-center
                  justify-center
                  h-12
                  w-12
                  rounded-xl
                  transition-all
                  duration-300
                  ${
                    active
                      ? `bg-slate-800 ${item.glow} shadow-lg`
                      : "bg-transparent text-slate-400 group-hover:bg-slate-800"
                  }
                `}
              >
                <Icon
                  size={24}
                  className="
                    transition-all
                    duration-300
                    group-hover:scale-110
                  "
                />
              </div>

              <span
                className={`
                  font-medium
                  transition-all
                  duration-300
                  ${
                    active
                      ? "text-white"
                      : "text-slate-400 group-hover:text-white"
                  }
                `}
              >
                {item.title}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-slate-800">

        <Link
          href="/settings"
          className="
            flex
            items-center
            gap-4
            p-4
            rounded-2xl
            text-slate-400
            hover:bg-slate-900
            hover:text-white
            transition-all
            duration-300
          "
        >
          <Settings size={22} />
          <span>Settings</span>
        </Link>

        <button
          className="
            w-full
            mt-2
            flex
            items-center
            gap-4
            p-4
            rounded-2xl
            text-red-400
            hover:bg-red-500/10
            transition-all
            duration-300
          "
        >
          <LogOut size={22} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}