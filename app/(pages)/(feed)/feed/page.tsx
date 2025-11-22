import React from "react";
import StoryContainer from "./components/main/story-container/story-container";
import { CreatePostForm } from "./components/main/create-post-form";
import PostFeed from "./components/main/post/post-feed";

/*
- Middle slot
- Contains all the posts
- Show posts here
- Allow create post at the top
- Note to self: Implement required features here
*/
export default function FeedPage() {
  return (
    <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
      <div className="_layout_middle_wrap">
        <div className="_layout_middle_inner">
          {/* Story Container */}
          <StoryContainer />

          {/* Create Post Form */}
          <CreatePostForm />

          {/* Post Feed */}
          <PostFeed />
        </div>
      </div>
    </div>
  );
}
