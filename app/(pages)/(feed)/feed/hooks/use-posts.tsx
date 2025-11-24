"use client";

import { getMyPosts, getPosts } from "@/app/(server)/actions/post.actions";
import { useInfiniteQuery } from "@tanstack/react-query";

export function usePosts(shouldFetchMyPosts?: boolean) {
  return useInfiniteQuery({
    queryKey: ["posts"],
    queryFn: async ({ pageParam = 0 }) =>
      shouldFetchMyPosts ? getMyPosts(pageParam) : getPosts(pageParam), // 0-based, because Spring Pageable is 0-based
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextPage = lastPage.pageable.pageNumber + 1;

      return lastPage.last ? undefined : nextPage;
    },
  });
}
