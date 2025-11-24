"use server";

import { apiInstance, getAccessToken } from "../lib";
import { buildEmptyPaginationResponse } from "../lib/dtos/pagination.dto";
import { TPostDto } from "../lib/dtos/post.dto";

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
