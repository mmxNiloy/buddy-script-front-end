import { TReactionType } from "@/app/(server)/dtos/post.dto";
import { ThumbsUp } from "lucide-react";
import React from "react";
import ReactionIcon from "./reaction-icon";

type Props = {
  reactionType?: TReactionType | null;
};

export default function ReactionButton({ reactionType }: Props) {
  return (
    <button className="_feed_inner_timeline_reaction_emoji _feed_reaction _feed_reaction_active">
      <span className="_feed_inner_timeline_reaction_link">
        {/* Default Icon for no reaction */}
        {!reactionType && <ThumbsUp width={20} height={20} />}

        {reactionType && <ReactionIcon reactionType={reactionType} />}

        <span className="capitalize">
          {reactionType ? reactionType : "Like"}
        </span>
      </span>
    </button>
  );
}
