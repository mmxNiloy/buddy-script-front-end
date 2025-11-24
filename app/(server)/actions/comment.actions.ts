"use server";

import { apiInstance, getAccessToken } from "../lib";
import { buildEmptyPaginationResponse } from "../lib/dtos/pagination.dto";
import { TCommentDto, TCreateCommentDto } from "../lib/dtos/post.dto";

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

export async function getRepliesOfAComment(
  commentId: string,
  page?: number,
  pageSize?: number
) {
  page = page || 0;
  pageSize = pageSize || 5;

  const authToken = await getAccessToken();

  const results = await apiInstance
    .getCommentService()
    .getRepliesOfAComment(commentId, authToken, { page, pageSize });

  if (results.ok) return results.payload;
  else throw new Error(results.message);
}

export async function createReplyForAComment(
  commentId: string,
  newComment: TCreateCommentDto
) {
  const authToken = await getAccessToken();

  const results = await apiInstance
    .getCommentService()
    .createReplyForAComment(commentId, newComment, authToken);

  if (results.ok) return null;
  else throw new Error(results.message);
}
