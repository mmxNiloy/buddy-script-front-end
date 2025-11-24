"use client";

import { reactToPost } from "@/app/(server)/actions/reaction.actions";
import { TReactionDto, TReactionType } from "@/app/(server)/lib/dtos/post.dto";
import { createClient } from "@/utils/supabase/client";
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
      const { data: userData, error } = await createClient().auth.getUser();

      if (error) return { previousReaction: null };

      await queryClient.cancelQueries({ queryKey: ["myReaction", postId] });

      const previousReaction = queryClient.getQueryData(["myReaction", postId]);

      queryClient.setQueryData(
        ["myReaction", postId],
        (oldData: TReactionDto | null | undefined) => {
          // Case 1: No previous reaction
          if (!oldData) {
            const mockReaction: TReactionDto = {
              author: {
                avatarUrl: "https://i.pravatar.cc/300",
                displayName: userData.user.user_metadata.display_name,
                id: "",
              },
              createdAt: new Date().toString(),
              id: Date.now().toString(),
              type: reactionType,
            };

            return mockReaction;
          }

          // Case 2: Same reaction
          if (reactionType === oldData.type) return null;

          // Case 3: Different reaction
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
        queryKey: ["myReaction", postId],
      });

      queryClient.invalidateQueries({
        queryKey: ["reaction-list", postId],
      });
    },
  });

  return mutation;
}
