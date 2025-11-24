"use server";

import { toBase64 } from "@/lib/utils";
import { apiInstance, getAccessToken } from "../lib";
import { buildEmptyPaginationResponse } from "../lib/dtos/pagination.dto";
import {
  PostPrivacy,
  TCreateCommentDto,
  TCreatePostValidator,
  TPostDto,
} from "../lib/dtos/post.dto";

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

export async function getMyPosts(page?: number, pageSize?: number) {
  page = page || 0;
  pageSize = pageSize || 10;

  const authToken = await getAccessToken();

  const results = await apiInstance
    .getPostService()
    .getMyPosts({ page, pageSize }, authToken);

  if (results.ok) {
    return results.payload;
  }

  return buildEmptyPaginationResponse<TPostDto>();
}

export async function createPost(data: TCreatePostValidator) {
  const authToken = await getAccessToken();

  // Upload image to imbb if exists
  const image = data.image;
  let imageUrl: string | undefined = undefined;
  const imbbApiKey = process.env.IMBB_API_KEY;
  if (image && imbbApiKey) {
    // Create form data with the image
    const formData: FormData = new FormData();
    formData.append("image", image);

    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${imbbApiKey}`,
      {
        method: "POST",
        body: formData,
      }
    );

    console.log("IMBB Responded with", res.status);

    if (res.ok) {
      const json = await res.json();
      if (json.data && json.data.url) {
        imageUrl = json.data.url;
      }
    }
  }

  const results = await apiInstance.getPostService().createPost(
    {
      content: data.content,
      privacy:
        data.privacy === "PUBLIC" ? PostPrivacy.PUBLIC : PostPrivacy.PRIVATE,
      imageUrl,
    },
    authToken
  );

  console.log("Create post result", results);

  if (results.ok) return null;
  else throw new Error(results.message);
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
