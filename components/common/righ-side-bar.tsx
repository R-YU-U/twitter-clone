import Image from "next/image";

import { IoSearchOutline } from "react-icons/io5";

export default function RightSideBar() {
  return (
    <aside className="fixed right-0 top-0 w-112.5 p-5 h-screen pr-20 hidden xl:block">
      <div className="flex items-center gap-2 rounded-full p-2 text-white border border-border">
        <IoSearchOutline />
        <input
          type="text"
          placeholder="Search X"
          className="w-full outline-none"
        />
      </div>
      <div className="mt-5 text-white border border-border rounded-lg p-4">
        <h3 className="font-bold text-2xl mb-4">Subscribe to Premium</h3>
        <p>
          Subscribe to unlock new features and if eligible, recieve a share of
          revenue.
        </p>
        <button className="mt-4 px-5 py-2 bg-[#1DA1F2] text-white rounded-full font-semibold cursor-pointer">
          Subscribe
        </button>
      </div>
      <div className="mt-5 text-white border border-border rounded-lg p-4">
        <h3 className="font-bold text-2xl mb-4">Who to follow</h3>
        <div className="flex mb-6 justify-between items-center">
          <div className="flex items-center gap-2">
            <Image
              src="/profile.jpg"
              alt="Profile Picture"
              width={50}
              height={50}
              className="w-10 h-10 object-cover rounded-full"
            />
            <div className="text-white">
              <p>Zara Anaya Patel</p>
              <p>@zara</p>
            </div>
          </div>
          <button className="py-2 px-5 bg-white text-black rounded-full font-semibold cursor-pointer">
            Subscribe
          </button>
        </div>
        <div className="flex mb-6 justify-between items-center">
          <div className="flex items-center gap-2">
            <Image
              src="/profile.jpg"
              alt="Profile Picture"
              width={50}
              height={50}
              className="w-10 h-10 object-cover rounded-full"
            />
            <div className="text-white">
              <p>Henry Cavil</p>
              <p>@henrycavil</p>
            </div>
          </div>
          <button className="py-2 px-5 bg-white text-black rounded-full font-semibold cursor-pointer">
            Subscribe
          </button>
        </div>
        <div className="flex mb-6 justify-between items-center">
          <div className="flex items-center gap-2">
            <Image
              src="/profile.jpg"
              alt="Profile Picture"
              width={50}
              height={50}
              className="w-10 h-10 object-cover rounded-full"
            />
            <div className="text-white">
              <p>Olivia Scott</p>
              <p>@oliviascott</p>
            </div>
          </div>
          <button className="py-2 px-5 bg-white text-black rounded-full font-semibold cursor-pointer">
            Subscribe
          </button>
        </div>
      </div>
    </aside>
  );
}
