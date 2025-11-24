import {
  TCreatePostDto,
  TPostDto,
  TPostPaginatedResponseDto,
} from "../dtos/post.dto";
import { PaginationProps } from "../types";
import BaseService from "./base.service";

export class PostService extends BaseService {
  async getPosts({ page, pageSize }: PaginationProps, authToken: string) {
    return await this.request<TPostPaginatedResponseDto>({
      endpoint: "post",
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

  async getMyPosts({ page, pageSize }: PaginationProps, authToken: string) {
    return await this.request<TPostPaginatedResponseDto>({
      endpoint: "post/my-posts",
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

  async createPost(data: TCreatePostDto, authToken: string) {
    return await this.request<TPostDto>({
      endpoint: "post",
      options: {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(data),
      },
    });
  }

  async updatePost() {}

  async deletePost() {}
}
