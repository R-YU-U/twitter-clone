import { supabase } from "@/lib/SupabaseClient";

export const createComment = async (
  userid: string,
  tweetId: string,
  content: string,
) => {
  const { error: insertError } = await supabase.from("comments").insert({
    user_id: userid,
    tweet_id: tweetId,
    content,
  });

  if (insertError) {
    console.error("Error creating comment:", insertError.message);
    return;
  }

  return true;
};

export const getComments = async (tweetId: string) => {
  const { error: fetchError, data } = await supabase
    .from("comments")
    .select("*, profiles (name, username, avatar_url)")
    .eq("tweet_id", tweetId)
    .order("created_at", { ascending: false });
  if (fetchError) {
    console.error("Error fetching comments:", fetchError.message);
    return;
  }
  return data ?? [];
};

export const deleteComment = async (commentId: string) => {
  const { error: deleteError } = await supabase
    .from("comments")
    .delete()
    .eq("id", commentId);

  if (deleteError) {
    console.error("Error deleting comment:", deleteError.message);
  }

  return true;
};

export const getCommentCount = async (tweetId: string) => {
  const { error: countError, count } = await supabase
    .from("comments")
    .select("id", { head: true, count: "exact" })
    .eq("tweet_id", tweetId);

  if (countError) {
    console.error("Error fetching comment count:", countError.message);
    return 0;
  }

  return count ?? 0;
};
