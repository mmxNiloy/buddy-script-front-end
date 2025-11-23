"use server";

import { apiInstance, getAccessToken } from "../lib";
import { TReactionDto } from "../lib/dtos/post.dto";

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
