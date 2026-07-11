"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  FileText,
  History,
  Brain,
  Bot,
  Target,
  Calendar,
  Newspaper,
  Wallet,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react";

export default function PremiumSidebar() {
  const pathname = usePathname();

  const menu = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      color: "text-cyan-400",
    },
    {
      title: "Trades",
      href: "/trades",
      icon: BookOpen,
      color: "text-orange-400",
    },
    {
      title: "Analytics",
      href: "/analytics",
      icon: BarChart3,
      color: "text-blue-400",
    },
    {
      title: "Reports",
      href: "/reports",
      icon: FileText,
      color: "text-purple-400",
    },
    {
      title: "Replay",
      href: "/replay",
      icon: History,
      color: "text-pink-400",
    },
    {
      title: "Self-Mastery",
      href: "/self-mastery",
      icon: Brain,
      color: "text-emerald-400",
    },
    {
      title: "AI Coach",
      href: "/ai-coach",
      icon: Bot,
      color: "text-violet-400",
    },
    {
      title: "Goals",
      href: "/goals",
      icon: Target,
      color: "text-yellow-400",
    },
    {
      title: "Calendar",
      href: "/calendar",
      icon: Calendar,
      color: "text-indigo-400",
    },
    {
      title: "Market News",
      href: "/market-news",
      icon: Newspaper,
      color: "text-red-400",
    },
    {
      title: "Accounts",
      href: "/accounts",
      icon: Wallet,
      color: "text-sky-400",
    },
    {
      title: "Settings",
      href: "/settings",
      icon: Settings,
      color: "text-slate-300",
    },
    {
      title: "Support",
      href: "/support",
      icon: HelpCircle,
      color: "text-slate-300",
    },
  ];

  return (
    <aside
      className="
        relative
        w-80
        min-h-screen
        overflow-y-auto
        border-r
        border-slate-800
        bg-[#020617]
      "
    >
      {/* Ambient Lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="absolute top-1/2 left-0 -translate-y-1/2 h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10">

        {/* Logo */}
        <div className="p-8 border-b border-slate-800">
          <div className="flex items-center gap-5">

            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-2xl" />

              <Image
                src="/logo.png"
                alt="Empire Logo"
                width={72}
                height={72}
                priority
                className="
                  relative
                  object-contain
                  drop-shadow-[0_0_20px_rgba(16,185,129,0.6)]
                "
              />
            </div>

            <div className="flex flex-col justify-center">
              <h1
                className="
                  text-6xl
                  font-extrabold
                  leading-none
                  tracking-tight
                  bg-gradient-to-r
                  from-emerald-300
                  via-cyan-300
                  to-emerald-500
                  bg-clip-text
                  text-transparent
                  drop-shadow-[0_0_25px_rgba(16,185,129,0.5)]
                "
              >
                Empire
              </h1>

              <p
                className="
                  mt-3
                  text-xs
                  uppercase
                  tracking-[0.45em]
                  text-cyan-300/80
                  leading-relaxed
                "
              >
                Trading Operating System
              </p>
            </div>

          </div>
        </div>

        {/* Navigation */}
        <nav className="p-5 space-y-3">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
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
                      ? `
                        bg-slate-900/80
                        border-slate-700
                        shadow-[0_0_30px_rgba(16,185,129,0.15)]
                      `
                      : `
                        bg-slate-900/40
                        border-transparent
                        hover:bg-slate-900/70
                        hover:border-slate-700
                        hover:translate-x-1
                      `
                  }
                `}
              >
                <div
                  className={`
                    h-12
                    w-12
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    bg-slate-900/80
                    ${item.color}
                  `}
                >
                  <Icon size={22} />
                </div>

                <span className="text-lg font-medium text-slate-300">
                  {item.title}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-5 border-t border-slate-800 mt-6">
          <button
            className="
              w-full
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
            <span className="text-lg">Logout</span>
          </button>
        </div>

      </div>
    </aside>
  );
}