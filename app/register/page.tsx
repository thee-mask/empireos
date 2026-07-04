"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";

type FormData = {
  fullName: string;
  email: string;
  password: string;
};

export default function RegisterPage() {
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

    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          full_name: data.fullName,
        },
      },
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage(
      "Account created successfully! Please check your email before logging in."
    );

    reset();

    setTimeout(() => {
      router.push("/login");
    }, 3000);

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-10 shadow-2xl">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-emerald-400">
            EmpireOS
          </h1>

          <p className="text-gray-400 mt-2">
            Create your trading account
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <div>
            <label className="block text-gray-300 mb-2">
              Full Name
            </label>

            <input
              {...register("fullName", { required: true })}
              type="text"
              placeholder="Douglas Maina"
              className="w-full rounded-lg bg-gray-800 border border-gray-700 p-3 text-white outline-none focus:border-emerald-400"
            />
          </div>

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
              {...register("password", {
                required: true,
                minLength: 6,
              })}
              type="password"
              placeholder="Minimum 6 characters"
              className="w-full rounded-lg bg-gray-800 border border-gray-700 p-3 text-white outline-none focus:border-emerald-400"
            />
          </div>

          {message && (
            <div className="rounded-lg bg-gray-800 border border-gray-700 p-3 text-sm text-center text-emerald-400">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 transition rounded-lg p-3 font-semibold text-white disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-emerald-400 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}