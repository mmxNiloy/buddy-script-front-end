"use server";

import { apiInstance, getAccessToken } from "../lib";
import { buildEmptyPaginationResponse } from "../lib/dtos/pagination.dto";
import { TCommentDto } from "../lib/dtos/post.dto";

export async function getCommentsOfAPost(
  postId: string,
  page?: number,
  pageSize?: number
) {
  page = page || 0;
  pageSize = pageSize || 5;

  const authToken = await getAccessToken();

  const results = await apiInstance
    .getCommentService()
    .getCommentsOfAPost(postId, authToken, { page, pageSize });

  if (results.ok) return results.payload;

  return buildEmptyPaginationResponse<TCommentDto>();
}
