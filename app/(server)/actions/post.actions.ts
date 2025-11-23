"use server";

import { apiInstance, getAccessToken } from "../lib";
import { TPostPaginatedResponseDto } from "../lib/dtos/post.dto";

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

  const emptyResponse: TPostPaginatedResponseDto = {
    content: [],
    empty: false,
    first: false,
    last: false,
    number: 0,
    numberOfElements: 0,
    pageable: {
      offset: 0,
      pageNumber: 0,
      pageSize: 0,
      paged: false,
      sort: {
        empty: false,
        sorted: false,
        unsorted: false,
      },
      unpaged: false,
    },
    size: 0,
    sort: {
      empty: false,
      sorted: false,
      unsorted: false,
    },
    totalElements: 0,
    totalPages: 0,
  };

  return emptyResponse;
}
