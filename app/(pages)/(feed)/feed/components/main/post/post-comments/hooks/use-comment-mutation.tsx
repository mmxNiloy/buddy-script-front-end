"use client";

import { createCommentForAPost } from "@/app/(server)/actions/post.actions";
import {
  TCommentDto,
  TCommentPaginatedResponseDto,
  TCreateCommentDto,
} from "@/app/(server)/lib/dtos/post.dto";
import { createClient } from "@/utils/supabase/client";
import {
  InfiniteData,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

export function useCommentMutation(postId: string) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async ({
      postId,
      newComment,
    }: {
      postId: string;
      newComment: TCreateCommentDto;
    }) => createCommentForAPost(postId, newComment),
    onMutate: async ({ postId, newComment }) => {
      const { data: userData, error } = await createClient().auth.getUser();

      if (error) return { previousComments: null };

      await queryClient.cancelQueries({ queryKey: ["comment-list", postId] });

      const previousComments = queryClient.getQueryData([
        "comment-list",
        postId,
      ]);

      const comment: TCommentDto = {
        user: {
          avatarUrl: "https://i.pravatar.cc/300",
          displayName: userData.user.user_metadata.display_name,
          id: "",
        },
        content: newComment.content,
        createdAt: new Date().toString(),
        id: Date.now().toString(),
        metadata: {
          reactions: {
            total: 0,
            recentReactions: [],
            myReaction: null,
          },
          replies: {
            total: 0,
            recentReplies: [],
          },
        },
      };

      queryClient.setQueryData(
        ["comment-list", postId],
        (
          oldData: InfiniteData<TCommentPaginatedResponseDto> | null | undefined
        ) => {
          if (!oldData) return oldData;

          return {
            pages: [
              {
                ...oldData.pages[0],
                content: [comment, ...oldData.pages[0].content],
              },
              ...oldData.pages.slice(1),
            ],
            pageParams: [...oldData.pageParams],
          };
        }
      );

      return { previousComments };
    },
    onError: (err, _, context) => {
      if (context?.previousComments) {
        queryClient.setQueryData(
          ["comment-list", postId],
          context.previousComments
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["comment-list", postId],
        refetchType: "active",
      });
    },
  });

  return mutation;
}
