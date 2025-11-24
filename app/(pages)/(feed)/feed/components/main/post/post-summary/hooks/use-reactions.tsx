"use client";

import { getReactionsOfAPost } from "@/app/(server)/actions/reaction.actions";
import { buildEmptyPaginationResponseWithContent } from "@/app/(server)/lib/dtos/pagination.dto";
import { TReactionDto } from "@/app/(server)/lib/dtos/post.dto";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

type Props = {
  postId: string;
  initialData?: TReactionDto[];
};

export function useReactions({ postId, initialData = [] }: Props) {
  return useInfiniteQuery({
    queryKey: ["reaction-list", postId],
    queryFn: async ({ pageParam = 0 }) =>
      getReactionsOfAPost(postId, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextPage = lastPage.pageable.pageNumber + 1;

      return lastPage.last ? undefined : nextPage;
    },
    initialData: {
      pages: [
        buildEmptyPaginationResponseWithContent<TReactionDto>(initialData),
      ],
      pageParams: [0],
    },
  });
}
