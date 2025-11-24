"use server";

import { apiInstance, getAccessToken } from "../lib";
import { buildEmptyPaginationResponse } from "../lib/dtos/pagination.dto";
import { TReactionDto } from "../lib/dtos/post.dto";

export async function getReactionsOfAPost(
  postId: string,
  page?: number,
  pageSize?: number
) {
  page = page || 0;
  pageSize = pageSize || 20;

  const authToken = await getAccessToken();

  const results = await apiInstance
    .getReactionService()
    .getReactionsOfAPost(postId, authToken, { page, pageSize });

  if (results.ok) return results.payload;

  return buildEmptyPaginationResponse<TReactionDto>();
}

export async function getMyReactionOfAPost(
  postId: string
): Promise<TReactionDto | null> {
  const authToken = await getAccessToken();

  const results = await apiInstance
    .getReactionService()
    .getMyReactionOfAPost(postId, authToken);

  return results.ok ? results.payload : null;
}

export async function reactToPost(postId: string, reactionType: string) {
  const authToken = await getAccessToken();

  const results = await apiInstance
    .getReactionService()
    .reactToPost(postId, reactionType, authToken);

  if (results.ok) return null;
  else throw new Error(results.message);
}

export async function getReactionsOfAComment(
  commentId: string,
  page?: number,
  pageSize?: number
) {
  page = page || 0;
  pageSize = pageSize || 20;

  const authToken = await getAccessToken();

  const results = await apiInstance
    .getReactionService()
    .getReactionsOfAComment(commentId, authToken, { page, pageSize });

  if (results.ok) return results.payload;

  return buildEmptyPaginationResponse<TReactionDto>();
}

export async function getMyReactionOfAComment(
  commentId: string
): Promise<TReactionDto | null> {
  const authToken = await getAccessToken();

  const results = await apiInstance
    .getReactionService()
    .getMyReactionOfAComment(commentId, authToken);

  return results.ok ? results.payload : null;
}

export async function reactToComment(commentId: string, reactionType: string) {
  const authToken = await getAccessToken();

  const results = await apiInstance
    .getReactionService()
    .reactToComment(commentId, reactionType, authToken);

  if (results.ok) return null;
  else throw new Error(results.message);
}
