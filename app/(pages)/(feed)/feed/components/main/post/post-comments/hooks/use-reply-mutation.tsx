"use client";

import { createReplyForAComment } from "@/app/(server)/actions/comment.actions";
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

export function useReplyMutation(postId: string) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async ({
      commentId,
      newComment,
    }: {
      commentId: string;
      newComment: TCreateCommentDto;
    }) => createReplyForAComment(commentId, newComment),
    onMutate: async ({ commentId, newComment }) => {
      const { data: userData, error } = await createClient().auth.getUser();

      if (error) return { previousComments: null };

      await queryClient.cancelQueries({ queryKey: ["reply-list", commentId] });

      const previousComments = queryClient.getQueryData([
        "reply-list",
        commentId,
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
        ["reply-list", commentId],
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
          ["reply-list", postId],
          context.previousComments
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["reply-list", postId],
        refetchType: "active",
      });
    },
  });

  return mutation;
}
