"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/SupabaseClient";
import { signUpUser } from "@/services/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const signup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim() === "" || password.trim() === "") {
      setMessage("Email and password are required");
      return;
    }
    if (password.length < 10) {
      setMessage("Password must be at least 10 characters");
      return;
    }

    const response = await signUpUser(email, password);
    if (response?.error) {
      setMessage(response.error);
    } else {
      setMessage("Signup successful!");
      setTimeout(() => {
        router.replace("/auth/callback");
      }, 2000);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.replace("/auth/callback");
      }
    });
  });

  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="max-w-75 w-[95%] py-12 rounded-lg">
        <h1 className="text-3xl font-bold text-primary-text mb-12">
          Sign up for X
        </h1>
        {message && (
          <p className="bg-primary py-1 mb-4 font-semibold text-center">
            {message}
          </p>
        )}
        <form onSubmit={signup}>
          <Input
            type="email"
            placeholder="Email"
            className="w-full bg-background outline-none rounded-md p-4 border border-b order text-white mb-5"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            type="password"
            placeholder="Password"
            className="w-full bg-background outline-none rounded-md p-4 border border-border text-white"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button className="w-full mt-8 rounded-full h-10 flex iterms-center justify-center gap-2 text-black bg-white cursor-pointer hover:bg-gray-200 font-semibold">
            Continue
          </Button>
        </form>
        <div className="flex items-center justify-center mt-6">
          <span className="mr-1">Already have an account? </span>
          <Link href="/" className="text-blue-500 hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
