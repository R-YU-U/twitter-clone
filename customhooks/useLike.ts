import { getUserLike, toggleLike, getLikesCount } from "@/services/likes";
import { Like } from "@/types/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useToggleLike = () => {
    const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, tweetId, hasLiked }: Like) =>
      toggleLike({ userId, tweetId, hasLiked }),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["likes", variables.tweetId] });
        queryClient.invalidateQueries({ queryKey: ["likes-count", variables.tweetId] });
    }
  });
};

export const useUserLike = (tweetId: string, userId: string | undefined) => {
  return useQuery({
    queryKey: ["likes", tweetId, userId],
    queryFn: () => getUserLike(tweetId, userId),
    enabled: !!userId && !!tweetId,
  });
}

export const useLikesCount = (tweetId: string) => {
  return useQuery({
    queryKey: ["likes-count", tweetId],
    queryFn: () => getLikesCount(tweetId),
    enabled: !!tweetId,
})}