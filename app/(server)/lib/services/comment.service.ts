import {
  TCommentPaginatedResponseDto,
  TCreateCommentDto,
} from "../dtos/post.dto";
import { PaginationProps } from "../types";
import BaseService from "./base.service";

export class CommentService extends BaseService {
  async getCommentsOfAPost(
    postId: string,
    authToken: string,
    { page, pageSize }: PaginationProps
  ) {
    return await this.request<TCommentPaginatedResponseDto>({
      endpoint: `comment/post/${postId}`,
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

  async createCommentForAPost(
    postId: string,
    newComment: TCreateCommentDto,
    authToken: string
  ) {
    return await this.request<void>({
      endpoint: `comment/post/${postId}`,
      options: {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(newComment),
      },
    });
  }

  async getRepliesOfAComment(
    commentId: string,
    authToken: string,
    { page, pageSize }: PaginationProps
  ) {
    return await this.request<TCommentPaginatedResponseDto>({
      endpoint: `comment/reply/${commentId}`,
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

  async createReplyForAComment(
    commentId: string,
    newComment: TCreateCommentDto,
    authToken: string
  ) {
    return await this.request<void>({
      endpoint: `comment/reply/${commentId}`,
      options: {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(newComment),
      },
    });
  }
}
