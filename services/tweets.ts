import { supabase } from "@/lib/SupabaseClient";

export const createTweet = async (
  userId: string,
  content: string | null,
  tweetImage: File | null,
) => {
  let imageUrl: null | string = null;
  let imagePath: null | string = null;

  if (tweetImage) {
    const timestamp = Date.now();
    const fileName = `${timestamp}_${tweetImage.name}`;

    const { error: imgError } = await supabase.storage
      .from("tweets-images")
      .upload(fileName, tweetImage);

    if (imgError) {
      console.error("Error uploading image:", imgError.message);
      return;
    }

    const {
      data: { publicUrl },
    } = await supabase.storage.from("tweets-images").getPublicUrl(fileName);

    imageUrl = publicUrl;
    imagePath = fileName;
  }

  const { error: insertError } = await supabase.from("tweets").insert({
    user_id: userId,
    content: content ? content : null,
    image_url: imageUrl,
    image_path: imagePath,
  });

  if (insertError) {
    console.error("Error creating tweet:", insertError.message);
    return;
  }

  return true;
};

export const getTweets = async () => {
  const { error, data } = await supabase
    .from("tweets")
    .select("*, profiles (name, username, avatar_url)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching tweets:", error.message);
  }

  return data;
};

export const deleteTweet = async (
  tweetId: string,
  imagePath: string | null,
) => {
  const { error: deleteTweet } = await supabase
    .from("tweets")
    .delete()
    .eq("id", tweetId);
  if (deleteTweet) {
    console.error("Error deleting tweet:", deleteTweet.message);
    return;
  }

  if (imagePath) {
    const { error: imageError } = await supabase.storage
      .from("tweets-images")
      .remove([imagePath]);

    if (imageError) {
      console.error("Error deleting tweet image:", imageError.message);
      return;
    }
  }
};

