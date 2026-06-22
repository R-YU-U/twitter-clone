import Link from "next/link";

import { GoHomeFill } from "react-icons/go";
import { FaFeather, FaRegUser, FaXTwitter } from "react-icons/fa6";
import { IoSearchOutline } from "react-icons/io5";
import { BiBell, BiEnvelope } from "react-icons/bi";
import { BsPeople } from "react-icons/bs";
import { TbDotsCircleHorizontal } from "react-icons/tb";

import { Button } from "../ui/button";
import Profile from "./profile";
import LogoutButton from "./logout-button";

export default function LeftSideBar() {
  return (
    <aside className="fixed left-0 top-0 w-12.5 lg:w-100 p-1 lg:p-4 h-screen lg:pl-30">
      <p className="mb-6 text-white">
        <FaXTwitter size={30} />
      </p>
      <div className="space-y-2">
        <Link
          href="/"
          className="flex items-center rounded-full text-white p-3 hover:bg-hover"
        >
          <GoHomeFill size={30} />
          <span className="hidden lg:inline text-xl ml-4 font-bold ">Home</span>
        </Link>
        <Link
          href="/explore"
          className="flex items-center rounded-full text-white p-3 hover:bg-hover"
        >
          <IoSearchOutline size={30} />
          <span className="hidden lg:inline ml-4 text-lg ">Explore</span>
        </Link>
        <Link
          href="/notifications"
          className="flex items-center rounded-full text-white p-3 hover:bg-hover"
        >
          <BiBell size={30} />
          <span className="hidden lg:inline ml-4 text-lg">Notifications</span>
        </Link>
        <Link
          href="/messages"
          className="flex items-center rounded-full text-white p-3 hover:bg-hover"
        >
          <BiEnvelope size={30} />
          <span className="hidden lg:inline ml-4 text-lg">Messages</span>
        </Link>
        <Link
          href="/communities"
          className="flex items-center rounded-full text-white p-3 hover:bg-hover"
        >
          <BsPeople size={30} />
          <span className="hidden lg:inline ml-4 text-lg">Communities</span>
        </Link>
        <Link
          href="/twitter"
          className="flex items-center rounded-full text-white p-3 hover:bg-hover"
        >
          <FaXTwitter size={30} />
          <span className="hidden lg:inline ml-4 text-lg">Twitter</span>
        </Link>
        <Link
          href="/profile"
          className="flex items-center rounded-full text-white p-3 hover:bg-hover"
        >
          <FaRegUser size={30} />
          <span className="hidden lg:inline ml-4 text-lg">Profile</span>
        </Link>
        <Link
          href="/settings"
          className="flex items-center rounded-full text-white p-3 hover:bg-hover"
        >
          <TbDotsCircleHorizontal size={30} />
          <span className="hidden lg:inline ml-4 text-lg">Settings</span>
        </Link>
      </div>
      <LogoutButton />
      <Button className="lg:hidden bg-[#1DA1F2] p-3 mt-3 rounded-full cursor-pointer text-white">
        <FaFeather size={20} />
      </Button>
      <Profile />
    </aside>
  );
}
