import Sidebar from "../components/sidebar/Sidebar";
import TopBar from "../components/topbar/TopBar";
import StatCard from "../components/cards/StatCard";
import MissionCard from "../components/widgets/MissionCard";
import EmpireScore from "../components/widgets/EmpireScore";
import EmperorDirective from "../components/widgets/EmperorDirective";
import RecentTrades from "../components/tables/RecentTrades";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-gray-950">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <section className="flex-1 p-8 bg-gray-950 text-white overflow-auto">

        {/* Top Navigation */}
        <TopBar />

        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            Welcome back, Douglas 👋
          </h1>

          <p className="text-gray-400 mt-2">
            Build your trading empire one disciplined trade at a time.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <StatCard title="Win Rate" value="72%" />
          <StatCard title="Discipline Score" value="95%" />
          <StatCard title="Trades Today" value="3" />
          <StatCard title="Current Streak" value="12 Days" />
        </div>

        {/* Mission + Empire Score */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <MissionCard />
          <EmpireScore />
        </div>

        {/* Emperor's Directive */}
        <div className="mb-8">
          <EmperorDirective />
        </div>

        {/* Recent Trades */}
        <RecentTrades />

      </section>
    </main>
  );
}