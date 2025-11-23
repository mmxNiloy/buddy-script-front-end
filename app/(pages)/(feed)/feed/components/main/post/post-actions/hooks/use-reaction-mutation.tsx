"use client";

import { reactToPost } from "@/app/(server)/actions/reaction.actions";
import { TReactionDto, TReactionType } from "@/app/(server)/lib/dtos/post.dto";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useReactionMutation(postId: string) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({
      postId,
      reactionType,
    }: {
      postId: string;
      reactionType: TReactionType;
    }) => reactToPost(postId, reactionType),
    onMutate: async ({ postId, reactionType }) => {
      await queryClient.cancelQueries({ queryKey: ["myReaction", postId] });

      const previousReaction = queryClient.getQueryData(["myReaction", postId]);

      queryClient.setQueryData(
        ["myReaction", postId],
        (oldData: TReactionDto | null | undefined) => {
          if (!oldData) return oldData;
          return {
            ...oldData,
            type: reactionType,
          };
        }
      );

      return { previousReaction };
    },
    onError: (err, _, context) => {
      if (context?.previousReaction) {
        queryClient.setQueryData(
          ["myReaction", postId],
          context.previousReaction
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });

      queryClient.invalidateQueries({
        queryKey: ["myReaction", postId],
      });
    },
  });

  return mutation;
}
