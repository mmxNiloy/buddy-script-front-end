import { TCommentDto } from "@/app/(server)/lib/dtos/post.dto";
import React from "react";
import CommentContainer from "./comment-container";

type Props = {
  comments: TCommentDto[];
};

export default function CommentList({ comments }: Props) {
  return (
    <div className="flex flex-col gap-2">
      {comments.map((comment) => (
        <CommentContainer key={comment.id} comment={comment} />
      ))}
    </div>
  );
}
