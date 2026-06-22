"use client";
import { useUserSession } from "@/customhooks/useUserSession";
import { Button } from "../ui/button";
import Link from "next/link";
import { supabase } from "@/lib/SupabaseClient";

export default function LogoutButton() {
  const { session } = useUserSession();

  const LogOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <>
      {session ? (
        <Button
          onClick={LogOut}
          className="hidden lg:inline mt-3 p-3 bg-white text-black rounded-full w-full h-10 font-bold cursor-pointer"
        >
          Logout
        </Button>
      ) : (
        <Link href="/" className="hidden lg:block text-center mt-3 p-2 bg-white text-black rounded-full w-full h-10 font-bold cursor-pointer">
          Login
        </Link>
      )}
    </>
  );
}
