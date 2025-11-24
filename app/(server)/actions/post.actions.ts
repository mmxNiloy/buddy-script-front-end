"use server";

import { apiInstance, getAccessToken } from "../lib";
import { buildEmptyPaginationResponse } from "../lib/dtos/pagination.dto";
import { TCreateCommentDto, TPostDto } from "../lib/dtos/post.dto";

export async function getPosts(page?: number, pageSize?: number) {
  page = page || 0;
  pageSize = pageSize || 10;

  const authToken = await getAccessToken();

  const results = await apiInstance
    .getPostService()
    .getPosts({ page, pageSize }, authToken);

  if (results.ok) {
    return results.payload;
  }

  return buildEmptyPaginationResponse<TPostDto>();
}

export async function createCommentForAPost(
  postId: string,
  newComment: TCreateCommentDto
) {
  const authToken = await getAccessToken();

  console.log("createCommentForAPost", postId, newComment, authToken);
  const results = await apiInstance
    .getCommentService()
    .createCommentForAPost(postId, newComment, authToken);

  if (results.ok) return null;
  else throw new Error(results.message);
}
