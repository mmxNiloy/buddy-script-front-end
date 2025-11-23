import z from "zod";

export const CreatePostValidator = z.object({
  content: z.string().nonempty({
    error: "Content is required",
  }),
  image: z.file().mime("image/*").optional(),
  privacy: z.enum(["public", "private"]).optional().default("public"),
});

export type TCreatePostValidator = z.infer<typeof CreatePostValidator>;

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

export type TPostPaginatedResponseDto = {
  content: TPostDto[];
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  numberOfElements: number;
  pageable: {
    offset: number;
    pageNumber: number;
    pageSize: number;
    paged: boolean;
    sort: {
      empty: boolean;
      sorted: boolean;
      unsorted: boolean;
    };
    unpaged: boolean;
  };
  size: number;
  sort: {
    empty: boolean;
    sorted: boolean;
    unsorted: boolean;
  };
  totalElements: number;
  totalPages: number;
};

export type TCreatePostDto = {
  content: string;
  imageUrl?: string;
  privacy?: PostPrivacy;
};
