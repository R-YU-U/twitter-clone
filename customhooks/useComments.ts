import {
  createComment,
  deleteComment,
  getCommentCount,
  getComments,
} from "@/services/comments";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      userId,
      tweetId,
      content,
    }: {
      userId: string;
      tweetId: string;
      content: string;
    }) => createComment(userId, tweetId, content),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["comments", variables.tweetId],
      });
      queryClient.invalidateQueries({
        queryKey: ["comments-count", variables.tweetId],
      });
    },
  });
};

export const useGetComments = (tweetId: string) => {
  return useQuery({
    queryKey: ["comments", tweetId],
    queryFn: () => getComments(tweetId),
    enabled: !!tweetId,
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      commentId,
    }: {
      tweetId: string;
      commentId: string;
    }) => deleteComment(commentId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["comments", variables.tweetId],
      });
      queryClient.invalidateQueries({
        queryKey: ["comments-count", variables.tweetId],
      });
    },
  });
};

export const useCommentCount = (tweetId: string) => {
  return useQuery({
    queryKey: ["comments-count", tweetId],
    queryFn: () => getCommentCount(tweetId),
    enabled: !!tweetId,
  });
};
