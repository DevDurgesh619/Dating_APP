"use client";

import { useRouter } from "next/navigation";
import { authClient } from "../auth-client";
import { useState } from "react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleSignin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await authClient.signIn.email({
      email,
      password,
    });

    setLoading(false);

    if (res?.error) {
      alert(res.error.message);
      return;
    }

    // User is now authenticated
    router.push("/dashboard");
  }

  return (
    <div className="flex flex-col items-center p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
      <p className="text-gray-500 mb-6">Sign in to your account</p>

      {/* OAuth Buttons (optional) */}
      <div className="w-full mb-4 space-y-3">
        <button
          onClick={() => authClient.signIn.social({ provider: "google" })}
          className="w-full border rounded-lg p-3"
        >
          Continue with Google
        </button>

        <button
          onClick={() => authClient.signIn.social({ provider: "github" })}
          className="w-full bg-black text-white rounded-lg p-3"
        >
          Continue with GitHub
        </button>
      </div>

      <div className="text-gray-400 my-4">Or continue with email</div>

      {/* Email + Password Form */}
      <form onSubmit={handleSignin} className="w-full space-y-3">
        <input
          type="email"
          placeholder="Email Address"
          className="w-full border rounded-lg p-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-lg p-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white rounded-lg p-3"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-600">
        Don’t have an account?{" "}
        <a href="/auth/signup" className="text-indigo-600">
          Sign Up
        </a>
      </p>
    </div>
  );
}
