import { getMyReactionOfAComment } from "@/app/(server)/actions/reaction.actions";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useCommentReactionMutation } from "./hooks/use-comment-reaction-mutation";
import { TReactionType } from "@/app/(server)/lib/dtos/post.dto";

type Props = {
  commentId: string;
};

export default function CommentLikeButton({ commentId }: Props) {
  // Find if I liked this comment
  const { data: myReaction } = useQuery({
    queryKey: ["myCommentReaction", commentId],
    queryFn: async () => getMyReactionOfAComment(commentId),
  });

  const { mutate } = useCommentReactionMutation(commentId);

  const handleReactionChange = (reaction: TReactionType) => {
    mutate({
      commentId,
      reactionType: reaction,
    });
  };

  return (
    <span
      onClick={() => handleReactionChange("LIKE")}
      className={cn("", myReaction && "_comment_liked")}
    >
      {myReaction ? "Liked" : "Like"}
    </span>
  );
}
