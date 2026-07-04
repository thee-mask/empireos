import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-10 shadow-2xl">

        <div className="text-center mb-10">

          <h1 className="text-4xl font-bold text-emerald-400">
            EmpireOS
          </h1>

          <p className="text-gray-400 mt-3">
            Build Your Trading Empire
          </p>

        </div>

        <form className="space-y-6">

          <div>

            <label className="block mb-2 text-gray-300">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 outline-none focus:border-emerald-400"
            />

          </div>

          <div>

            <label className="block mb-2 text-gray-300">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 outline-none focus:border-emerald-400"
            />

          </div>

          <Link
            href="/"
            className="block w-full text-center bg-emerald-500 hover:bg-emerald-600 transition rounded-lg p-3 font-semibold"
          >
            Sign In
          </Link>

        </form>

        <div className="text-center mt-8">

          <p className="text-gray-400">

            Don't have an account?

            <Link
              href="/register"
              className="text-emerald-400 ml-2 hover:underline"
            >
              Create Account
            </Link>

          </p>

        </div>

      </div>

    </main>
  );
}