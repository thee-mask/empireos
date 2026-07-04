import { Bell, Search, UserCircle2 } from "lucide-react";

export default function TopBar() {
  return (
    <div className="flex justify-between items-center bg-gray-900 border border-gray-800 rounded-xl p-4 mb-8">

      <div className="flex items-center gap-3 bg-gray-800 px-4 py-2 rounded-lg w-96">
        <Search size={18} />
        <input
          className="bg-transparent outline-none w-full"
          placeholder="Search trades, setups..."
        />
      </div>

      <div className="flex items-center gap-6">

        <Bell className="cursor-pointer hover:text-emerald-400" />

        <div className="flex items-center gap-2">
          <UserCircle2 size={32} />
          <div>
            <p className="font-semibold">Douglas</p>
            <p className="text-gray-400 text-sm">
              Empire Trader
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}