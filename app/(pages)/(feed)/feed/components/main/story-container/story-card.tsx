import React from "react";
import { TStory } from "./types/story.schema";
import Image from "next/image";

type Props = {
  story: TStory;
};

export default function StoryCard({ story }: Props) {
  return (
    <div className="col-xl-3 col-lg-3 col-md-4 col-sm-4 col">
      <div className="_feed_inner_public_story size-full _b_radious6">
        <div className="_feed_inner_public_story_image size-full">
          <Image
            fill
            src={story.bgImageUrl}
            alt="Image"
            className="_public_story_img"
          />
          <div className="_feed_inner_pulic_story_txt">
            <p className="_feed_inner_pulic_story_para">
              {story.user.displayName}
            </p>
          </div>
          <div className="_feed_inner_public_mini">
            <Image
              src={story.user.avatarUrl}
              alt="Image"
              width={40}
              height={40}
              className="_public_mini_img"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
