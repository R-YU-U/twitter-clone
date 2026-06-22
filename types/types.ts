import { Session } from "@supabase/supabase-js";

export type Tweet = {
  id: string;
  user_id: string;
  content: string;
  image_url: string;
  created_at: string;
  image_path: string;
  profiles: {
    id: string;
    name: string;
    username: string;
    avatar_url: string;
  };
};

export type TweetActionProps = {
  creatorId: string;
  tweetId: string;
  imagePath: string;
  isTweetPostViewPage: boolean;
};

export type Comment = {
  id: string;
  user_id: string;
  tweet_id: string;
  content: string;
  created_at: string;
  profiles: {
    id: string;
    name: string;
    username: string;
    avatar_url: string;
  }
}

export type CommentActionProps = {
  creatorId: string;
  commentId: string;
  tweetId: string;
}

export type Like = {
  userId: string | undefined;
  tweetId: string;
  hasLiked: boolean;
}

export type LikeButtonProps = {
  tweetId: string;
  userId: string | undefined;
  session: Session | null;
}