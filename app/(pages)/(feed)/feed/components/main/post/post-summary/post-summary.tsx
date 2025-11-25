"use client";

import { TPostDto } from "@/app/(server)/lib/dtos/post.dto";
import React, { useMemo } from "react";
import PostReactionDialog from "./post-reactions-dialog";
import Image from "next/image";
import { useReactions } from "./hooks/use-reactions";

type Props = {
  post: TPostDto;
};

export default function PostSummary({ post }: Props) {
  const { data: reactions, isFetching } = useReactions({
    postId: post.id,
    initialData: post.metadata.reactions.recentReactions,
  });

  const totalReactions = useMemo(
    () => reactions?.pages[0].totalElements,
    [reactions?.pages]
  );

  const clampedReactions = useMemo(
    () => Math.min(9, totalReactions - 5),
    [totalReactions]
  );

  const previewReactions = useMemo(
    () =>
      reactions?.pages
        .map((group) => group.content)
        .flat()
        .splice(0, 5),
    [reactions?.pages]
  );

  return (
    <div className="_feed_inner_timeline_total_reacts _padd_r24 _padd_l24 _mar_b26">
      {/* Preview recent reactions
      show recent 5 reactions as avatars
      Show remaining reactions count upto 9
      Show a plus sign if remaining reactions are greater than 9
       */}
      <PostReactionDialog
        initialData={post.metadata.reactions}
        postId={post.id}
        asChild
      >
        <div className="_feed_inner_timeline_total_reacts_image">
          {previewReactions.map((reaction, idx) => (
            <Image
              key={reaction.id}
              src={reaction.author.avatarUrl ?? "/assets/images/avatar.png"}
              alt="Image"
              height={32}
              width={32}
              className={idx === 0 ? "_react_img1" : "_react_img"}
            />
          ))}

          {totalReactions > 5 && (
            <p className="_feed_inner_timeline_total_reacts_para">
              {clampedReactions}
              {totalReactions > 14 && "+"}
            </p>
          )}
        </div>
      </PostReactionDialog>
      <div className="_feed_inner_timeline_total_reacts_txt">
        <p className="_feed_inner_timeline_total_reacts_para1">
          <a href="#0">
            <span>{post.metadata.comments.total}</span> Comment
          </a>
        </p>
        <p className="_feed_inner_timeline_total_reacts_para2">
          <span>{post.metadata.shares}</span> Share
        </p>
      </div>
    </div>
  );
}
