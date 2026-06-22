"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/SupabaseClient";
import { signInUser } from "@/services/auth";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const signin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim() === "" || password.trim() === "") {
      setMessage("Email and password are required");
      return;
    }

    const response = await signInUser(email, password);

    if (response?.error) {
      setMessage(response.error);
    } else {
      setMessage("Login successful!");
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
        <h1 className="text-3xl font-bold text-primary-text">Sign in to X</h1>
        <Button
          variant="outline"
          className="flex justify-center items-center w-full mt-10 h-10 bg-white rounded-2xl cursor-pointer hover:bg-gray-200"
        >
          <Image
            src="/google.svg"
            alt="Google Logo"
            width={20}
            height={20}
            className="mr-2 object-cover"
          />
          <span className="text-black">Sign in with Google</span>
        </Button>
        <div className="flex items-center my-6">
          <div className="grow h-px bg-border" />
          <span className="text-md text-primary-text px-4">or</span>
          <div className="grow h-px bg-border" />
        </div>
        {message && (
          <p className="bg-primary py-1 mb-4 font-semibold text-center">
            {message}
          </p>
        )}
        <form onSubmit={signin}>
          <Input
            type="email"
            placeholder="Email"
            className="w-full bg-background outline-none rounded-md p-4 border border-border text-white mb-4"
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
        <Button className="w-full mt-8 rounded-full h-10 flex iterms-center justify-center gap-2 text-white bg-transparent font-semibold border border-border cursor-pointer hover:bg-gray-200 hover:text-black">
          Forgot Password?
        </Button>
        <div className="flex items-center justify-center mt-6">
          <span className="mr-1">Don&apos;t have an account? </span>
          <Link href="/auth/signup" className="text-blue-500 hover:underline">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
