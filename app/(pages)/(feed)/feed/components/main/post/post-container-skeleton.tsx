import { Skeleton } from "@/components/ui/skeleton";
import { ThumbsUp } from "lucide-react";

export default function PostContainerSkeleton() {
  return (
    <div className="_feed_inner_timeline_post_area _b_radious6 _padd_b24 _padd_t24 _mar_b16">
      <div className="_feed_inner_timeline_content _padd_r24 _padd_l24">
        <div className="_feed_inner_timeline_post_top">
          <div className="_feed_inner_timeline_post_box">
            <div className="_feed_inner_timeline_post_box_image">
              <Skeleton className="size-8 rounded-full" />
            </div>
            <div className="_feed_inner_timeline_post_box_txt">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        </div>

        {/* Post content */}
        <Skeleton className="h-16 w-full" />
        {/* Post image */}
        <Skeleton className="rounded-xl w-full h-64" />
      </div>

      <div className="_feed_inner_timeline_total_reacts _padd_r24 _padd_l24 _mar_b26">
        <div className="_feed_inner_timeline_total_reacts_image">
          <Skeleton className="size-8 rounded-full" />
        </div>
        <div className="_feed_inner_timeline_total_reacts_txt">
          <p className="_feed_inner_timeline_total_reacts_para1">
            <a href="#0">Comment</a>
          </p>
          <p className="_feed_inner_timeline_total_reacts_para2">Share</p>
        </div>
      </div>

      <div className="_feed_inner_timeline_reaction">
        <button
          disabled
          className="_feed_inner_timeline_reaction_emoji _feed_reaction disabled:opacity-50"
        >
          <span className="_feed_inner_timeline_reaction_link">
            <ThumbsUp width={20} height={20} />

            <span className="capitalize">Like</span>
          </span>
        </button>
        <button className="_feed_inner_timeline_reaction_comment _feed_reaction">
          <span className="_feed_inner_timeline_reaction_link">
            <svg
              className="_reaction_svg"
              xmlns="http://www.w3.org/2000/svg"
              width={21}
              height={21}
              fill="none"
              viewBox="0 0 21 21"
            >
              <path
                stroke="#000"
                d="M1 10.5c0-.464 0-.696.009-.893A9 9 0 019.607 1.01C9.804 1 10.036 1 10.5 1v0c.464 0 .696 0 .893.009a9 9 0 018.598 8.598c.009.197.009.429.009.893v6.046c0 1.36 0 2.041-.317 2.535a2 2 0 01-.602.602c-.494.317-1.174.317-2.535.317H10.5c-.464 0-.696 0-.893-.009a9 9 0 01-8.598-8.598C1 11.196 1 10.964 1 10.5v0z"
              />
              <path
                stroke="#000"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.938 9.313h7.125M10.5 14.063h3.563"
              />
            </svg>
            Comment
          </span>
        </button>
        <button className="_feed_inner_timeline_reaction_share _feed_reaction">
          <span className="_feed_inner_timeline_reaction_link">
            <svg
              className="_reaction_svg"
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={21}
              fill="none"
              viewBox="0 0 24 21"
            >
              <path
                stroke="#000"
                strokeLinejoin="round"
                d="M23 10.5L12.917 1v5.429C3.267 6.429 1 13.258 1 20c2.785-3.52 5.248-5.429 11.917-5.429V20L23 10.5z"
              />
            </svg>
            Share
          </span>
        </button>
      </div>

      {/* <PostCommentForm /> */}

      {/* <PostCommentSection postId={post.id} /> */}
    </div>
  );
}
