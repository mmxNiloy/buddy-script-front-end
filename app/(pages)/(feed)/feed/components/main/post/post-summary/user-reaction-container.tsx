import { TReactionDto } from "@/app/(server)/lib/dtos/post.dto";
import Image from "next/image";
import React from "react";
import TimeAgo from "timeago-react";

type Props = {
  reaction: TReactionDto;
};

export default function UserReactionContainer({ reaction }: Props) {
  return (
    <div className="flex gap-2 my-2">
      <div className="relative">
        <Image
          src={reaction.author.avatarUrl ?? "/assets/images/avatar.png"}
          height={48}
          width={48}
          alt={`${reaction.author.displayName}'s reaction`}
          className="rounded-full hover:opacity-50 bg-gray-300 ring-blue-200 ring-2"
        />
        <span className="absolute select-none -bottom-1.5 -right-1.5 transform text-white text-lg font-semibold">
          {reaction.type === "LOVE"
            ? "❤️"
            : reaction.type === "HAHA"
            ? "😂"
            : "👍"}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-primary">{reaction.author.displayName}</p>
        <TimeAgo
          datetime={reaction.createdAt}
          live={false}
          className="text-sm"
        />
      </div>
    </div>
  );
}
