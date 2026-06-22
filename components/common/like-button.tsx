import { FaHeart, FaRegHeart } from "react-icons/fa6";
import { Button } from "../ui/button";
import { LikeButtonProps } from "@/types/types";
import {
  useLikesCount,
  useToggleLike,
  useUserLike,
} from "@/customhooks/useLike";

export default function LikeButton({
  tweetId,
  userId,
  session,
}: LikeButtonProps) {
  const { data: hasLiked } = useUserLike(tweetId, userId);
  const { mutate } = useToggleLike();
  const { data: likesCount } = useLikesCount(tweetId);

  const handleLike = () => {
    if (!session) return;

    mutate({ userId, tweetId, hasLiked: !!hasLiked });
  };

  return (
    <>
      {hasLiked ? (
        <Button
          onClick={handleLike}
          className="bg-transparent hover:bg-transparent text-pink-700 flex items-center gap-1 hover:text-pink-400 cursor-pointer"
        >
          <FaHeart />
          <span className="text-sm">{likesCount}</span>
        </Button>
      ) : (
        <Button
          onClick={handleLike}
          className="bg-transparent hover:bg-transparent text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer"
        >
          <FaRegHeart />
          <span className="text-sm">{likesCount}</span>
        </Button>
      )}
    </>
  );
}
