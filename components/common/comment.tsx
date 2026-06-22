"use client";
import { useGetComments } from "@/customhooks/useComments";
import moment from "moment";
import Image from "next/image";
import { BsThreeDots } from "react-icons/bs";
import CommentActions from "./comment-actions";

export default function Comment({ tweetId }: { tweetId: string }) {
  const { error, isError, isLoading, data: comments } = useGetComments(tweetId);

  if (isLoading) return <h1 className="text-xl text-white">Loading...</h1>;
  if (isError) return <h1 className="text-2xl text-white">{error.message}</h1>;
  return (
    <div>
      {comments?.map((comment) => {
        return (
          <div
            key={comment.id}
            className="flex gap-3 px-4 py-2 border-b border-border"
          >
            <Image
              src={`${comment.profiles.avatar_url}`}
              alt="Profile Picture"
              width={40}
              height={40}
              className="w-10 h-10 object-cover rounded-full shrink-0"
            />
            <div className="w-full">
              <div className="flex justify-between">
                <div>
                  <span>{comment.profiles.name}</span>
                  <span className="text-secondary-text">@{comment.profiles.username}</span>
                  <span className="text-secondary-text">{moment(comment.created_at).fromNow()}</span>
                </div>
                <BsThreeDots className="text-secondary-text cursor-pointer" />
              </div>
              <div className="text-white my-2 block">
                {comment.content}
              </div>
              <CommentActions creatorId={comment.user_id} commentId={comment.id} tweetId={tweetId} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
