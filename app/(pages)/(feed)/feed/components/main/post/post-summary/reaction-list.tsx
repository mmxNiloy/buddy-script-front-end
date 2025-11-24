import { TReactionDto } from "@/app/(server)/lib/dtos/post.dto";
import React from "react";
import UserReactionContainer from "./user-reaction-container";
import UserReactionContainerSkeleton from "./user-reaction-container-skeleton";

type Props = {
  reactions: TReactionDto[];
  isLoading?: boolean;
  isError?: boolean;
};

export default function ReactionList({ reactions, isLoading, isError }: Props) {
  if (isLoading)
    return (
      <>
        {Array.from({ length: 10 }, (_, idx) => idx).map((idx) => (
          <UserReactionContainerSkeleton
            key={`user-reaction-container-skeleton-${idx}`}
          />
        ))}
      </>
    );

  return (
    <>
      {reactions.map((reaction) => (
        <UserReactionContainer reaction={reaction} key={reaction.id} />
      ))}
    </>
  );
}
