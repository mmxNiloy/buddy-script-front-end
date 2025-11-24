import { TReactionType } from "@/app/(server)/lib/dtos/post.dto";
import Image from "next/image";
import React from "react";

type Props = {
  reactionType: TReactionType;
};

export default function ReactionIcon({ reactionType }: Props) {
  return (
    <Image
      height={20}
      width={20}
      src={`/assets/icons/${reactionType.toLowerCase()}.svg`}
      alt={`${reactionType} reaction icon`}
    />
  );
}
