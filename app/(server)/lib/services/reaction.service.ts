import { TReactionDto, TReactionPaginatedResponseDto } from "../dtos/post.dto";
import { PaginationProps } from "../types";
import BaseService from "./base.service";

export class ReactionService extends BaseService {
  async getReactionsOfAPost(
    postId: string,
    authToken: string,
    { page, pageSize }: PaginationProps
  ) {
    return await this.request<TReactionPaginatedResponseDto>({
      endpoint: `reaction/post/${postId}`,
      params: new URLSearchParams({
        page: page.toString(),
        pageSize: pageSize.toString(),
      }),
      options: {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      },
    });
  }

  async getReactionsOfAComment(
    commentId: string,
    authToken: string,
    { page, pageSize }: PaginationProps
  ) {
    return await this.request<TReactionPaginatedResponseDto>({
      endpoint: `reaction/comment/${commentId}`,
      params: new URLSearchParams({
        page: page.toString(),
        pageSize: pageSize.toString(),
      }),
      options: {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      },
    });
  }

  async getMyReactionOfAPost(postId: string, authToken: string) {
    return await this.request<TReactionDto>({
      endpoint: `reaction/my/post/${postId}`,
      options: {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      },
    });
  }

  async getMyReactionOfAComment(commentId: string, authToken: string) {
    return await this.request<TReactionDto>({
      endpoint: `reaction/comment/my/${commentId}`,
      options: {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      },
    });
  }

  async reactToPost(postId: string, reactionType: string, authToken: string) {
    return await this.request<void>({
      endpoint: `reaction/post/${postId}/${reactionType}`,
      options: {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      },
    });
  }

  async reactToComment(
    commentId: string,
    reactionType: string,
    authToken: string
  ) {
    return await this.request<void>({
      endpoint: `reaction/comment/${commentId}/${reactionType}`,
      options: {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      },
    });
  }
}
