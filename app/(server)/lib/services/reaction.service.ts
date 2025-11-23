import { TReactionDto } from "../dtos/post.dto";
import BaseService from "./base.service";

export class ReactionService extends BaseService {
  async getMyReactionOfAPost(postId: string, authToken: string) {
    return await this.request<TReactionDto>({
      endpoint: `reaction/my/post/${postId}`,
      options: {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      },
    });
  }

  async reactToPost(postId: string, reactionType: string, authToken: string) {
    return await this.request<void>({
      endpoint: `reaction/post/${postId}/${reactionType}`,
      options: {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      },
    });
  }
}
