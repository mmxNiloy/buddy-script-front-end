"use server";

import {
  PostPrivacy,
  TCommentDto,
  TPostActionResponse,
  TPostDto,
  TReactionDto,
} from "../dtos/post.dto";

export async function getPosts(page?: number, limit?: number) {
  page = page || 1;
  limit = limit || 5;

  const mockReactions: TReactionDto[] = Array.from({ length: 5 }, (_, idx) => ({
    id: `reaction-${idx + 1}`,
    type: "like",
    createdAt: new Date().toString(),
    user: {
      id: `user-1`,
      displayName: "Radovan SkillArena",
      avatarUrl: `/assets/images/react_img${idx + 1}.png`,
    },
  }));

  const mockComment: TCommentDto = {
    id: "comment-1",
    content:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    createdAt: new Date().toString(),
    user: {
      id: "user-1",
      displayName: "Radovan SkillArena",
      avatarUrl: "/assets/images/avatar.png",
    },
    metadata: {
      reactions: {
        total: 20,
        recentReactions: [],
        myReaction: null,
      },
      replies: {
        total: 10,
        recentReplies: [],
      },
    },
  };

  const mockPost: TPostDto = {
    id: "post-1",
    content: "-Healthy Tracking App",
    imageUrl: "/assets/images/timeline_img.png",
    createdAt: new Date().toString(),
    privacy: PostPrivacy.PUBLIC,
    metadata: {
      user: {
        id: "user-1",
        displayName: "Radovan SkillArena",
        avatarUrl: "/assets/images/avatar.png",
      },
      reactions: {
        total: 20,
        recentReactions: mockReactions,
        myReaction: "like",
      },
      comments: {
        total: 12,
        recentComments: [mockComment],
      },
      shares: 122,
    },
  };

  // TODO: Call API and fetch posts

  return {
    posts: Array.from({ length: limit }, () => mockPost),
    page,
    totalPages: 3,
    limit,
  } satisfies TPostActionResponse;
}

export async function reactToPost(postId: string, reactionType: string) {
  // TODO: Call API
}
