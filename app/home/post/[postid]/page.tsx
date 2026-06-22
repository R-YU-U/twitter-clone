import Comment from "@/components/common/comment";
import GoBackButton from "@/components/common/go-back-button";
import ReplyPost from "@/components/common/reply-post";
import TweetActions from "@/components/common/tweet-actions";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/SupabaseClient";
import { Tweet } from "@/types/types";
import moment from "moment";
import Image from "next/image";
import { BsThreeDots } from "react-icons/bs";

const getTweetById = async (id: string) => {
  const { error, data } = await supabase
    .from("tweets")
    .select("*, profiles (name, username, avatar_url)")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.log("Error fetching tweet:", error.message);
  }

  return data;
};

export default async function PostPage({
  params,
}: {
  params: Promise<{ postid: string }>;
}) {
  const { postid } = await params;
  const tweet: Tweet | null = await getTweetById(postid);

  if (!tweet || !tweet.profiles) {
    return (
      <div className="px-4 py-6 text-white">
        <GoBackButton />
        <span className="font-bold text-xl">Post</span>
        <p className="mt-4">Post not found.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-3 px-4 py-2">
        <div className="flex gap-3 items-center text-white">
          <GoBackButton />
          <span className="font-bold text-xl">Post</span>
        </div>
        <Button className="border border-border bg-transparent rounded-full px-4 py-1 cursor-pointer">
          Reply
        </Button>
      </div>
      <div className="flex gap-4 px-4 py-2 border-b border-border">
        <Image
          src={tweet.profiles.avatar_url}
          alt="Profile Picture"
          width={40}
          height={40}
          className="w-10 h-10 object-cover rounded-full shrink-0"
        />
        <div className="w-full">
          <div className="flex justify-between">
            <div className="flex gap-1 items-center text-sm">
              <span className="text-white font-bold">
                {tweet.profiles.name}
              </span>
              <span className="text-secondary-text">
                @{tweet.profiles.username}
              </span>
              <span className="text-secondary-text">
                {moment(tweet.created_at).fromNow()}
              </span>
            </div>
            <BsThreeDots className="text-secondary-text cursor-pointer" />
          </div>
          {tweet.content && (
            <div className="text-white my-2 block">{tweet.content}</div>
          )}
          {tweet.image_url && (
            <div>
              <Image
                src={tweet.image_url}
                alt="post-image"
                width={1800}
                height={1800}
                className="h-70 md:h-130 w-full rounded-lg border border-border object-cover"
              />
            </div>
          )}
          <TweetActions creatorId={tweet.user_id} tweetId={tweet.id} imagePath={tweet.image_path} isTweetPostViewPage={true} />
        </div>
      </div>
      <ReplyPost tweetId={tweet.id} />
      <Comment tweetId={tweet.id} />
    </div>
  );
}
