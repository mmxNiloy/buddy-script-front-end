"use client";

import React, { useMemo } from "react";
import CommentContainer from "./comment-container";
import { TCommentDto, TPostDto } from "@/app/(server)/lib/dtos/post.dto";
import { useComments } from "./hooks/use-comments";
import { Button } from "@/components/ui/button";
import CommentList from "./comment-list";

type Props = {
  post: TPostDto;
};

// TODO: Dynamically load comments
// TODO: Post comment
// TODO: Implement comment reactions
export default function PostCommentSection({ post }: Props) {
  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
  } = useComments({
    postId: post.id,
    initialData: post.metadata.comments.recentComments,
  });

  const allComments = useMemo(
    () => data.pages.map((group) => group.content).flat(),
    [data]
  );

  // Fetch comments here
  return (
    <div className="_timline_comment_main">
      {/* Dynamically render comments */}
      <CommentList comments={allComments} />
      <div className="_previous_comment">
        <div className="w-full flex items-center justify-center">
          {hasNextPage && (
            <Button
              className="cursor-pointer hover:underline _previous_comment_txt"
              variant="link"
              onClick={() => fetchNextPage()}
              disabled={!hasNextPage || isFetching}
            >
              {isFetchingNextPage
                ? "Loading more..."
                : hasNextPage
                ? "View previous comments"
                : "Nothing more to load"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
