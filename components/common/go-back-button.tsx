"use client"

import { FaArrowLeft } from "react-icons/fa6";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

export default function GoBackButton() {
  const router = useRouter();

  return (
    <Button
      onClick={() => router.back()}
      className="bg-transparent hover:bg-transparent cursor-pointer"
    >
      <FaArrowLeft size={20} />
    </Button>
  );
}
