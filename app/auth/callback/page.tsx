"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/SupabaseClient";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Callback() {
  const router = useRouter();
  const [image, setImage] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  const setUpProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !username || !image) {
      setMessage("All fields are required");
      return;
    }

    const timestamp = Date.now();
    const fileName = `${timestamp}_${image.name}`;

    const { error: imgError } = await supabase.storage
      .from("avatars")
      .upload(fileName, image);

    if (imgError) {
      setMessage(imgError.message);
      return;
    }

    const {
      data: { publicUrl },
    } = await supabase.storage.from("avatars").getPublicUrl(fileName);

    const { error: insertError } = await supabase.from("profiles").insert({
      id: user?.id,
      email: user?.email,
      name,
      username,
      avatar_url: publicUrl,
    });

    if (insertError) {
      setMessage(insertError.message);
      return;
    }

    setMessage("Profile setup successful!");
    setTimeout(() => {
      router.replace("/home");
    }, 2000);
  };

  useEffect(() => {
    const handleAuth = async () => {
      const {
        error: userError,
        data: { user },
      } = await supabase.auth.getUser();
      if (userError || !user) {
        router.replace("/auth/signup");
        return;
      }

      setUser(user);

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) {
        router.replace("/auth/signup");
        return;
      }

      if (profile) {
        router.replace("/home");
        return;
      }

      setIsChecking(false);
    };

    handleAuth();
  }, [router]);

  if (isChecking)
    return <h1 className="text-xl text-white">Checking Profile</h1>;

  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="max-w-75 w-[95%] py-12 rounded-lg">
        <h1 className="text-3xl font-bold text-primary-text mb-12">
          Setup Profile
        </h1>
        {message && (
          <p className="bg-primary py-1 mb-4 font-semibold text-center">
            {message}
          </p>
        )}
        <form onSubmit={setUpProfile}>
          <Input
            type="text"
            placeholder="Name"
            className="w-full bg-background outline-none rounded-md p-4 border border-b order text-white mb-5"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="text"
            placeholder="Username"
            className="w-full bg-background outline-none rounded-md p-4 border border-border text-white"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <label htmlFor="avatar" className="text-white mt-5 mb-2 block">
            Profile Pic
          </label>
          <Input
            id="avatar"
            type="file"
            placeholder="Profile Picture"
            className="w-full bg-background outline-none rounded-md border border-border text-white"
            onChange={(e) => {
              const files = e.target.files;
              if (!files) return;
              const file = files[0];
              setImage(file);
            }}
          />
          <Button className="w-full mt-8 rounded-full h-10 flex iterms-center justify-center gap-2 text-black bg-white cursor-pointer hover:bg-gray-200 font-semibold">
            Continue
          </Button>
        </form>
      </div>
    </div>
  );
}
