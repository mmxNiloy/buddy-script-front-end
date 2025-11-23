"use client";

import { reactToPost } from "@/app/(server)/actions/post.actions";
import {
  TPostActionResponse,
  TPostDto,
  TReactionType,
} from "@/app/(server)/dtos/post.dto";
import {
  InfiniteData,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

export function useReactionMutation() {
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
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      const previousPosts = queryClient.getQueryData(["posts"]);

      queryClient.setQueryData(
        ["posts"],
        (oldData: InfiniteData<TPostActionResponse> | undefined | null) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              posts: page.posts.map((post) => {
                if (post.id !== postId) return post;
                return {
                  ...post,
                  metadata: {
                    ...post.metadata,
                    reactions: {
                      ...post.metadata.reactions,
                      myReaction:
                        reactionType === post.metadata.reactions.myReaction
                          ? null
                          : reactionType,
                      total:
                        post.metadata.reactions.total +
                        // Check if the user has already reacted
                        // If so, check if the reaction type is the same
                        // If so, remove the reaction
                        // If not, add the reaction
                        (post.metadata.reactions.myReaction !== null &&
                        post.metadata.reactions.myReaction === reactionType
                          ? -1
                          : 1),
                    },
                  },
                };
              }),
            })),
          };
        }
      );

      return { previousPosts };
    },
    onError: (err, _, context) => {
      if (context?.previousPosts) {
        queryClient.setQueryData(["posts"], context.previousPosts);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });
    },
  });

  return mutation;
}
