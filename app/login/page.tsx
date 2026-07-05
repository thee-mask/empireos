"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";

type FormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm<FormData>();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function onSubmit(data: FormData) {
    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      reset();

      // Temporary until we finish SSR authentication
      router.push("/");
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-10 shadow-2xl">

        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-emerald-400">
            EmpireOS
          </h1>

          <p className="text-gray-400 mt-2">
            Login to your trading account
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <div>
            <label className="block text-gray-300 mb-2">
              Email
            </label>

            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-lg bg-gray-800 border border-gray-700 p-3 text-white outline-none focus:border-emerald-400"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Password
            </label>

            <input
              {...register("password", { required: true })}
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg bg-gray-800 border border-gray-700 p-3 text-white outline-none focus:border-emerald-400"
            />
          </div>

          {message && (
            <div className="rounded-lg bg-red-900/30 border border-red-700 p-3 text-sm text-center text-red-300">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 transition rounded-lg p-3 font-semibold text-white disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="text-emerald-400 hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}