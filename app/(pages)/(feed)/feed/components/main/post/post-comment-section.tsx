"use client";

import React from "react";
import CommentContainer from "./comment-container";
import { TCommentDto } from "@/app/(server)/lib/dtos/post.dto";

type Props = {
  postId: string;
};

// TODO: Dynamically load comments
// TODO: Post comment
// TODO: Implement comment reactions
export default function PostCommentSection({ postId }: Props) {
  const mockComment: TCommentDto = {
    id: "comment-1",
    content:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    createdAt: new Date().toString(),
    user: {
      id: "user-1",
      displayName: "Radovan SkillArena",
      avatarUrl: "/assets/images/avatar.png",
    },
    metadata: {
      reactions: {
        myReaction: null,
        total: 20,
        recentReactions: [],
      },
      replies: {
        total: 10,
        recentReplies: [],
      },
    },
  };

  // Fetch comments here
  return (
    <div className="_timline_comment_main">
      <div className="_previous_comment">
        <button type="button" className="_previous_comment_txt">
          View 4 previous comments
        </button>
      </div>
      {/* Dynamically render comments */}
      <CommentContainer comment={mockComment} />
    </div>
  );
}
