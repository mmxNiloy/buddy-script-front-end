"use client";

import { getReactionsOfAComment } from "@/app/(server)/actions/reaction.actions";
import { useInfiniteQuery } from "@tanstack/react-query";

type Props = {
  commentId: string;
};

export function useCommentReactions({ commentId }: Props) {
  return useInfiniteQuery({
    queryKey: ["comment-reaction-list", commentId],
    queryFn: async ({ pageParam = 0 }) =>
      getReactionsOfAComment(commentId, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextPage = lastPage.pageable.pageNumber + 1;

      return lastPage.last ? undefined : nextPage;
    },
  });
}
