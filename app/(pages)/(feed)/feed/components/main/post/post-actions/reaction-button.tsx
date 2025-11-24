"use client";

import { ReactionList, TReactionType } from "@/app/(server)/lib/dtos/post.dto";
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
import { useQuery } from "@tanstack/react-query";
import { getMyReactionOfAPost } from "@/app/(server)/actions/reaction.actions";
import { cn } from "@/lib/utils";

type Props = {
  reactionType?: TReactionType | null;
  postId: string;
};

export default function ReactionButton({ postId }: Props) {
  const [open, setOpen] = useState(false);

  const { mutate } = useReactionMutation(postId);
  const {
    data: myReaction,
    isLoading,
    isFetching,
    isError,
    isSuccess,
  } = useQuery({
    queryKey: ["myReaction", postId],
    queryFn: async () => getMyReactionOfAPost(postId),
  });

  const handleReactionChange = (reaction: TReactionType) => {
    mutate({
      postId,
      reactionType: reaction,
    });
    setOpen(false);
  };

  return (
    <HoverCard open={open} onOpenChange={setOpen}>
      <HoverCardTrigger asChild>
        <button
          className={cn(
            "_feed_inner_timeline_reaction_emoji _feed_reaction",
            isSuccess && myReaction && "_feed_reaction_active"
          )}
          onClick={() => handleReactionChange(myReaction?.type || "LIKE")}
        >
          <span className="_feed_inner_timeline_reaction_link">
            {/* Default Icon for no reaction */}
            {(isError || !isSuccess || !myReaction) && (
              <ThumbsUp width={20} height={20} />
            )}

            {myReaction && <ReactionIcon reactionType={myReaction.type} />}

            <span className="capitalize">
              {myReaction ? myReaction.type.toLowerCase() : "Like"}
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
              variant={
                myReaction?.type.toLowerCase() === reaction.toLowerCase()
                  ? "default"
                  : "ghost"
              }
              className="flex-col h-fit"
            >
              <span className="size-8">
                <ReactionIcon reactionType={reaction} />
              </span>
              <span className="capitalize text-xs">
                {reaction.toLowerCase()}
              </span>
            </Button>
          </div>
        ))}
      </HoverCardContent>
    </HoverCard>
  );
}
