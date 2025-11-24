import z from "zod";
import { TPaginatedResponseBase, TPaginationBase } from "./pagination.dto";

export const CreatePostValidator = z.object({
  content: z.string().nonempty({
    error: "Content is required",
  }),
  image: z.file().mime(["image/webp", "image/jpeg", "image/png"]).optional(),
  privacy: z.enum(["PUBLIC", "PRIVATE"]).optional().default("PUBLIC"),
});

export type TCreatePostValidator = z.infer<typeof CreatePostValidator>;

export type TCreatePostInternalDto = Omit<TCreatePostValidator, "image"> & {
  image?: string | ArrayBuffer | null;
};

export type TUserMetadata = {
  id: string;
  displayName: string;
  avatarUrl?: string;
};

export type TReactionType = "LIKE" | "LOVE" | "HAHA";
export const ReactionList = ["LIKE", "LOVE", "HAHA"] as const;

export type TReactionDto = {
  id: string;
  type: TReactionType;
  createdAt: string;
  author: TUserMetadata;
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

export const CreateCommentValidator = z.object({
  content: z.string().nonempty("Please enter a comment"),
});

export type TCreateCommentDto = z.infer<typeof CreateCommentValidator>;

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

export type TPostPaginatedResponseDto = TPaginatedResponseBase<TPostDto>;

export type TCreatePostDto = {
  content: string;
  imageUrl?: string;
  privacy?: PostPrivacy;
};

export type TReactionPaginatedResponseDto =
  TPaginatedResponseBase<TReactionDto>;

export type TCommentPaginatedResponseDto = TPaginatedResponseBase<TCommentDto>;
