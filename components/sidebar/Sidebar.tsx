"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  BarChart3,
  BrainCircuit,
  BookOpen,
  Target,
  CandlestickChart,
  Settings,
  UserCircle2,
  Activity,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Journal",
    href: "/trades",
    icon: BookOpen,
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    title: "AI Coach",
    href: "/ai",
    icon: BrainCircuit,
  },
  {
    title: "Trade Replay",
    href: "/replay",
    icon: CandlestickChart,
  },
  {
    title: "Setups",
    href: "/setups",
    icon: Target,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 min-h-screen bg-[#0B1120] border-r border-gray-800 flex flex-col justify-between">

      {/* Top */}
      <div>

        <div className="px-8 py-8 border-b border-gray-800">

          <h1 className="text-3xl font-bold text-emerald-400">
            EmpireOS
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Build Your Trading Empire
          </p>

        </div>

        <nav className="p-6 space-y-2">

          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  pathname === item.href
                    ? "bg-emerald-500 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <Icon size={20} />

                <span>{item.title}</span>
              </Link>
            );
          })}

        </nav>

        <div className="px-6 mt-6">

          <div className="bg-gray-900 rounded-xl p-4">

            <div className="flex items-center gap-2 text-emerald-400">

              <Activity size={18} />

              <span className="font-semibold">
                Broker Status
              </span>

            </div>

            <p className="text-gray-400 text-sm mt-2">
              Not Connected
            </p>

          </div>

          <div className="bg-gray-900 rounded-xl p-4 mt-4">

            <div className="flex items-center gap-2 text-cyan-400">

              <BrainCircuit size={18} />

              <span className="font-semibold">
                AI Coach
              </span>

            </div>

            <p className="text-gray-400 text-sm mt-2">
              Ready
            </p>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-gray-800 p-6">

        <div className="flex items-center gap-3">

          <UserCircle2
            size={45}
            className="text-emerald-400"
          />

          <div>

            <h2 className="font-semibold">
              Douglas
            </h2>

            <p className="text-sm text-gray-400">
              Free Plan
            </p>

          </div>

        </div>

        <Link
          href="/settings"
          className="flex items-center gap-3 mt-6 text-gray-400 hover:text-white"
        >
          <Settings size={20} />

          Settings

        </Link>

      </div>

    </aside>
  );
}