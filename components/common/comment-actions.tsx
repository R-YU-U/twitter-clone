"use client";
import {
  FaRegBookmark,
  FaRegComment,
  FaRegHeart,
  FaRepeat,
  FaTrash,
} from "react-icons/fa6";
import { Button } from "../ui/button";
import { IoIosStats } from "react-icons/io";
import { useUserSession } from "@/customhooks/useUserSession";
import { CommentActionProps } from "@/types/types";
import { useDeleteComment } from "@/customhooks/useComments";

export default function CommentActions({
  creatorId,
  commentId,
  tweetId,
}: CommentActionProps) {
  const { session } = useUserSession();
  const userId = session?.user.id;
  const { mutate } = useDeleteComment();

  const handleDeleteComment = () => {
    mutate({
      tweetId,
      commentId,
    });
  };

  return (
    <div className="flex justify-between my-4">
      <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
        <FaRegComment />
        <span className="text-sm">1.5k</span>
      </div>
      {userId === creatorId ? (
        <Button
          onClick={handleDeleteComment}
          className="bg-transparent hover:bg-transparent text-red-700 flex items-center gap-1 cursor-pointer"
        >
          <FaTrash />
        </Button>
      ) : (
        <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
          <FaRepeat />
          <span className="text-sm">7.5k</span>
        </div>
      )}
      <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
        <FaRegHeart />
        <span className="text-sm">2.5k</span>
      </div>
      <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
        <IoIosStats />
        <span className="text-sm">5k</span>
      </div>
      <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
        <FaRegBookmark />
      </div>
    </div>
  );
}
