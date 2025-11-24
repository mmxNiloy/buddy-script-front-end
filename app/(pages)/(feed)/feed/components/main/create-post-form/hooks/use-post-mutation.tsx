"use client";

import { createPost } from "@/app/(server)/actions/post.actions";
import {
  PostPrivacy,
  TCreatePostValidator,
  TPostDto,
  TPostPaginatedResponseDto,
} from "@/app/(server)/lib/dtos/post.dto";
import { createClient } from "@/utils/supabase/client";
import {
  InfiniteData,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

export function usePostMutation() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async ({ data }: { data: TCreatePostValidator }) =>
      createPost(data),
    onMutate: async ({ data }) => {
      const { data: userData, error } = await createClient().auth.getUser();

      if (error) return { previousComments: null };

      await queryClient.cancelQueries({ queryKey: ["posts"] });

      const previousPosts = queryClient.getQueryData(["posts"]);
      const privacy =
        data.privacy === "PUBLIC" ? PostPrivacy.PUBLIC : PostPrivacy.PRIVATE;

      // No optimistic update for private posts
      if (privacy === PostPrivacy.PRIVATE) {
        return { previousPosts };
      }

      let imageUrl: string | undefined = undefined;

      if (data.image) {
        imageUrl = URL.createObjectURL(data.image);
      }

      const newPost: TPostDto = {
        id: Date.now().toString(),
        content: data.content,
        imageUrl,
        createdAt: new Date().toString(),
        privacy,
        metadata: {
          user: {
            id: "",
            displayName: userData.user.user_metadata.display_name,
            avatarUrl: "https://i.pravatar.cc/300",
          },
          reactions: {
            total: 0,
            recentReactions: [],
            myReaction: null,
          },
          comments: {
            total: 0,
            recentComments: [],
          },
          shares: 0,
        },
      };

      queryClient.setQueryData(
        ["posts"],
        (
          oldData: InfiniteData<TPostPaginatedResponseDto> | null | undefined
        ) => {
          if (!oldData) return oldData;

          return {
            pages: [
              {
                ...oldData.pages[0],
                content: [newPost, ...oldData.pages[0].content],
              },
              ...oldData.pages.slice(1),
            ],
            pageParams: [...oldData.pageParams],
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
        refetchType: "active",
      });
    },
  });

  return mutation;
}
