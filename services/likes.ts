import { supabase } from "@/lib/SupabaseClient";
import { Like } from "@/types/types";

export const toggleLike = async ({ userId, tweetId, hasLiked }: Like) => {
  if (hasLiked) {
    const { error } = await supabase
      .from("likes")
      .delete()
      .eq("user_id", userId)
      .eq("tweet_id", tweetId);

    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase
      .from("likes")
      .insert([{ user_id: userId, tweet_id: tweetId }]);

    if (error) throw new Error(error.message);
  }
};

export const getUserLike = async (
  tweetId: string,
  userId: string | undefined,
) => {
  const { data, error } = await supabase
    .from("likes")
    .select("*")
    .eq("tweet_id", tweetId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return !!data;
};

export const getLikesCount = async (tweetId: string) => {
  const { count, error } = await supabase
    .from("likes")
    .select("id", { head: true, count: "exact" })
    .eq("tweet_id", tweetId);

  if (error) throw new Error(error.message);

  return count ?? 0;
};
