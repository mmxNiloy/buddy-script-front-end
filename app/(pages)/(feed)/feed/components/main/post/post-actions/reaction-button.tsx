"use client";

import { ReactionList, TReactionType } from "@/app/(server)/dtos/post.dto";
import { ThumbsUp } from "lucide-react";
import React, { useState } from "react";
import ReactionIcon from "./reaction-icon";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";
import { useReactionMutation } from "./hooks/use-reaction-mutation";

type Props = {
  reactionType?: TReactionType | null;
  postId: string;
};

export default function ReactionButton({ postId, reactionType }: Props) {
  const [open, setOpen] = useState(false);

  const { mutate } = useReactionMutation();

  const handleReactionChange = (reaction: TReactionType) => {
    setOpen(false);
    mutate({
      postId,
      reactionType: reaction,
    });
  };

  return (
    <HoverCard open={open} onOpenChange={setOpen}>
      <HoverCardTrigger asChild>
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
      </HoverCardTrigger>
      <HoverCardContent side="top" align="start" className="flex gap-2 w-fit">
        {/* List of reactions */}
        {ReactionList.map((reaction) => (
          <div className="rounded-md overflow-clip" key={reaction}>
            <Button
              onClick={() => handleReactionChange(reaction)}
              variant={reactionType === reaction ? "default" : "ghost"}
              className="flex-col h-fit"
            >
              <span className="size-8">
                <ReactionIcon reactionType={reaction} />
              </span>
              <span className="capitalize text-xs">{reaction}</span>
            </Button>
          </div>
        ))}
      </HoverCardContent>
    </HoverCard>
  );
}
