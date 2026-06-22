"use client";
import { useGetUser } from "@/customhooks/useGetUser";
import Image from "next/image";
import { HiDotsHorizontal } from "react-icons/hi";
import { SpinnerCircularFixed } from "spinners-react";

export default function Profile() {
  const { session, loading, profile, gettingSession } = useGetUser();

  if (loading)
    return (
      <div className="flex justify-center items-center py-4">
        <SpinnerCircularFixed color="#1DA1F2" size={25} />
      </div>
    );
  if (gettingSession)
    return (
      <div className="flex justify-center items-center py-4">
        <SpinnerCircularFixed color="#1DA1F2" size={25} />
      </div>
    );
  if (!session) return null;
  if (!profile) return null;

  return (
    <div className="mt-10 flex items-center justify-between text-white">
      <div className="flex items-center gap-2">
        {profile?.avatar_url && (
          <Image
            src={profile.avatar_url}
            alt="Profile Picture"
            width={50}
            height={50}
            className="w-10 h-10 object-cover rounded-full"
          />
        )}
        <div className="hidden lg:block">
          <p className="font-semibold">{profile?.name}</p>
          <p className="font-light text-secondary-text">@{profile?.username}</p>
        </div>
      </div>
      <HiDotsHorizontal size={20} className="hidden lg:block" />
    </div>
  );
}
