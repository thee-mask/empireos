import Sidebar from "../components/sidebar/Sidebar";
import StatCard from "../components/cards/StatCard";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-gray-950">
      <Sidebar />

      <section className="flex-1 p-10 text-white">
        <h1 className="text-5xl font-bold">
          Welcome back, Douglas 👋
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Build your trading empire one disciplined trade at a time.
        </p>

        <div className="grid grid-cols-4 gap-6 mt-10">
          <StatCard title="Win Rate" value="72%" />
          <StatCard title="Discipline Score" value="95%" />
          <StatCard title="Trades Today" value="3" />
          <StatCard title="Current Streak" value="12 Days" />
        </div>
      </section>
    </main>
  );
}