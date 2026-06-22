"use client";
import { useUserSession } from "@/customhooks/useUserSession";
import { TweetActionProps } from "@/types/types";
import {
  FaRegBookmark,
  FaRegComment,
  FaRepeat,
  FaTrash,
} from "react-icons/fa6";
import { IoIosStats } from "react-icons/io";
import { Button } from "../ui/button";
import { useDeleteTweet } from "@/customhooks/useTweets";
import { useRouter } from "next/navigation";
import { useCommentCount } from "@/customhooks/useComments";
import LikeButton from "./like-button";

export default function TweetActions({
  creatorId,
  tweetId,
  imagePath,
  isTweetPostViewPage,
}: TweetActionProps) {
  const { session } = useUserSession();
  const userId = session?.user.id;
  const { mutate } = useDeleteTweet();
  const router = useRouter();
  const { data: commentCount } = useCommentCount(tweetId);

  const handleDeleteTweet = () => {
    mutate(
      {
        tweetId: tweetId,
        imagePath: imagePath || undefined,
      },
      {
        onSuccess: () => {
          if (isTweetPostViewPage) {
            router.replace("/home");
          }
        },
      },
    );
  };
  return (
    <div className="flex justify-between my-4">
      <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
        <FaRegComment />
        <span className="text-sm">{commentCount}</span>
      </div>
      {userId === creatorId ? (
        <Button
          onClick={handleDeleteTweet}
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
      <LikeButton tweetId={tweetId} userId={userId} session={session} />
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
