import { TPostDto } from "@/app/(server)/lib/dtos/post.dto";
import React from "react";
import TimeAgo from "timeago-react";
import PostHeaderMenu from "./post-header-menu";
import Image from "next/image";

type Props = {
  post: TPostDto;
};

export default function PostHeader({ post }: Props) {
  return (
    <div className="_feed_inner_timeline_post_top">
      <div className="_feed_inner_timeline_post_box">
        <div className="_feed_inner_timeline_post_box_image">
          <Image
            width={32}
            height={32}
            src={post.metadata.user.avatarUrl ?? "/assets/images/post_img.png"}
            alt=""
            className="_post_img"
          />
        </div>
        <div className="_feed_inner_timeline_post_box_txt">
          <h4 className="_feed_inner_timeline_post_box_title">
            {post.metadata.user.displayName}
          </h4>
          <p className="_feed_inner_timeline_post_box_para">
            <TimeAgo datetime={post.createdAt} live={false} />
            {" . "}
            <a href="#0" className="capitalize">
              {post.privacy.toLowerCase()}
            </a>
          </p>
        </div>
      </div>
      <PostHeaderMenu />
    </div>
  );
}
