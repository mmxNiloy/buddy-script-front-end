"use client";

import React from "react";
import { usePosts } from "../../../hooks/use-posts";
import PostContainer from "./post-container";
import { Button } from "@/components/ui/button";
import PostContainerSkeleton from "./post-container-skeleton";

type Props = {
  shouldFetchMyPosts?: boolean;
};

export default function PostFeed({ shouldFetchMyPosts = false }: Props) {
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = usePosts(shouldFetchMyPosts);

  // TODO: Add error UI
  return status === "pending" ? (
    <>
      {Array.from({ length: 10 }, (_, idx) => idx).map((idx) => (
        <PostContainerSkeleton key={`post-container-skeleton-${idx}`} />
      ))}
    </>
  ) : status === "error" ? (
    <p>Error: {error.message}</p>
  ) : (
    <>
      {data.pages.map((group, i) => (
        <React.Fragment key={i}>
          {group.content.map((post, idx) => (
            <PostContainer key={`${post.id}-${idx}`} post={post} />
          ))}
        </React.Fragment>
      ))}
      <div className="w-full flex items-center justify-center">
        <Button
          className="cursor-pointer hover:underline"
          variant="link"
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetching}
        >
          {isFetchingNextPage
            ? "Loading more..."
            : hasNextPage
            ? "Load More"
            : "Nothing more to load"}
        </Button>
      </div>
      {/* <div>{isFetching && !isFetchingNextPage ? "Fetching..." : null}</div> */}
    </>
  );
}
