"use client";

import { getCommentsOfAPost, getRepliesOfAComment } from "@/app/(server)/actions/comment.actions";
import { buildEmptyPaginationResponseWithContent } from "@/app/(server)/lib/dtos/pagination.dto";
import { TCommentDto } from "@/app/(server)/lib/dtos/post.dto";
import { useInfiniteQuery } from "@tanstack/react-query";

type Props = {
  commentId: string;
  initialData?: TCommentDto[];
};

export function useReplies({ commentId, initialData = [] }: Props) {
  return useInfiniteQuery({
    queryKey: ["reply-list", commentId],
    queryFn: async ({ pageParam = 0 }) => getRepliesOfAComment(commentId, pageParam),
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
