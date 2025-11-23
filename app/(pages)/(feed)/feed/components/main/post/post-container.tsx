import React from "react";
import PostCommentSection from "./post-comment-section";
import { TPostDto } from "@/app/(server)/lib/dtos/post.dto";
import TimeAgo from "timeago-react";
import { PostHeader } from "./post-header";
import { PostSummary } from "./post-summary";
import { PostActions } from "./post-actions";
import PostCommentForm from "./post-comment-form";

type PostContainerProps = {
  post: TPostDto;
};

export default function PostContainer({ post }: PostContainerProps) {
  return (
    <div className="_feed_inner_timeline_post_area _b_radious6 _padd_b24 _padd_t24 _mar_b16">
      <div className="_feed_inner_timeline_content _padd_r24 _padd_l24">
        <PostHeader post={post} />

        {/* Post content */}
        <h4 className="_feed_inner_timeline_post_title">{post.content}</h4>

        {/* Post image */}
        {post.imageUrl && (
          <div className="_feed_inner_timeline_image">
            <img src={post.imageUrl} alt="" className="_time_img" />
          </div>
        )}
      </div>

      {/* 
        Contains the reactions count, 
        comment count, share count, and 
        opens a modal for reactions 
      */}
      <PostSummary post={post} />

      {/* Contains the buttons for reaction, comment, and share
        TODO: Implement reactions
        TODO: Implement focus on comment input 
         */}
      <PostActions post={post} />

      <PostCommentForm />

      <PostCommentSection postId={post.id} />
    </div>
  );
}
