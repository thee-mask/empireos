import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-10 shadow-2xl">

        <div className="text-center mb-10">

          <h1 className="text-4xl font-bold text-emerald-400">
            EmpireOS
          </h1>

          <p className="text-gray-400 mt-3">
            Create Your Trading Empire
          </p>

        </div>

        <form className="space-y-6">

          <div>

            <label className="block mb-2 text-gray-300">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 outline-none focus:border-emerald-400"
            />

          </div>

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
              placeholder="Create a password"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 outline-none focus:border-emerald-400"
            />

          </div>

          <Link
            href="/login"
            className="block w-full text-center bg-emerald-500 hover:bg-emerald-600 transition rounded-lg p-3 font-semibold"
          >
            Create Account
          </Link>

        </form>

        <div className="text-center mt-8">

          <p className="text-gray-400">

            Already have an account?

            <Link
              href="/login"
              className="text-emerald-400 ml-2 hover:underline"
            >
              Sign In
            </Link>

          </p>

        </div>

      </div>

    </main>
  );
}