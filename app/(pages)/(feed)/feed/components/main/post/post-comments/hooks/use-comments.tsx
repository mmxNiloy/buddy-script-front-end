"use client";

import { getCommentsOfAPost } from "@/app/(server)/actions/comment.actions";
import { buildEmptyPaginationResponseWithContent } from "@/app/(server)/lib/dtos/pagination.dto";
import { TCommentDto } from "@/app/(server)/lib/dtos/post.dto";
import { useInfiniteQuery } from "@tanstack/react-query";

type Props = {
  postId: string;
  initialData?: TCommentDto[];
};

export function useComments({ postId, initialData = [] }: Props) {
  return useInfiniteQuery({
    queryKey: ["comment-list", postId],
    queryFn: async ({ pageParam = 0 }) => getCommentsOfAPost(postId, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextPage = lastPage.pageable.pageNumber + 1;

      return lastPage.last ? undefined : nextPage;
    },
    initialData: {
      pages: [
        buildEmptyPaginationResponseWithContent<TCommentDto>(initialData),
      ],
      pageParams: [0],
    },
  });
}
