// app/auth/signup/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { authClient } from "../auth-client";
import { useState } from "react";

export default function SignUpPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
    const router = useRouter()
  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await authClient.signUp.email({
      name: fullName,
      email,
      password,
    });

    setLoading(false);

    if (res?.error) {
      alert(res.error.message);
      return;
    }

    alert("Account created!");
    router.push("/onboarding-1")
  }

  return (
    <div className="flex flex-col items-center p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Create Account</h1>
      <p className="text-gray-500 mb-6">Sign up to get started</p>

      {/* OAuth Buttons */}
      <div className="w-full mb-4 space-y-3">
        <button
          onClick={() => authClient.signIn.social({ provider: "google"})}
          className="w-full border rounded-lg p-3 flex items-center justify-center"
        >
          Continue with Google
        </button>

        <button
          onClick={() => authClient.signIn.social({ provider: "github" })}
          className="w-full bg-black text-white rounded-lg p-3 flex items-center justify-center"
        >
          Continue with GitHub
        </button>
      </div>

      <div className="text-gray-400 my-4">Or continue with</div>

      {/* Email Signup Form */}
      <form onSubmit={handleSignup} className="w-full space-y-3">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full border rounded-lg p-3"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border rounded-lg p-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-lg p-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white rounded-lg p-3"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-600">
        Already have an account?{" "}
        <a href="/auth/signin" className="text-indigo-600">
          Sign In
        </a>
      </p>
    </div>
  );
}
