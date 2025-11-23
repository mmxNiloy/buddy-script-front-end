import z from "zod";

export const CreatePostDto = z.object({
  content: z.string().nonempty({
    error: "Content is required",
  }),
  image: z.file().mime("image/*").optional(),
  privacy: z.enum(["public", "private"]).optional().default("public"),
});

export type TCreatePostDto = z.infer<typeof CreatePostDto>;

export type TUserMetadata = {
  id: string;
  displayName: string;
  avatarUrl?: string;
};

export type TReactionType = "like" | "love" | "haha";
export const ReactionList = ["like", "love", "haha"] as const;

export type TReactionDto = {
  id: string;
  type: TReactionType;
  createdAt: string;
  user: TUserMetadata;
};

export type TReactionMetadata = {
  total: number;
  recentReactions: TReactionDto[];
  myReaction: TReactionType | null;
};

export type TCommentMetadata = {
  reactions: TReactionMetadata;

  replies: {
    total: number;
    recentReplies: TCommentDto[];
  };
};

export type TCommentDto = {
  id: string;
  content: string;
  createdAt: string;
  user: TUserMetadata;
  metadata: TCommentMetadata;
};

export type TPostMetadata = {
  user: TUserMetadata;
  reactions: TReactionMetadata;
  comments: {
    total: number;
    recentComments: TCommentDto[];
  };
  shares: number;
};

export enum PostPrivacy {
  PUBLIC = "PUBLIC",
  PRIVATE = "PRIVATE",
}

export type TPostDto = {
  id: string;
  content: string;
  imageUrl: string | null | undefined;
  createdAt: string;
  privacy: PostPrivacy;
  metadata: TPostMetadata;
};

export type TPostActionResponse = {
  posts: TPostDto[];
  page: number;
  totalPages: number;
  limit: number;
};
