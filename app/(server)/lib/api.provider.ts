import { PostService } from "./services";
import { ReactionService } from "./services/reaction.service";

export default class ApiProvider {
  // Services
  private postService: PostService;
  private reactionService: ReactionService;

  private static instance: ApiProvider;

  static getInstance(): ApiProvider {
    if (!ApiProvider.instance) {
      ApiProvider.instance = new ApiProvider();
    }
    return ApiProvider.instance;
  }

  getPostService() {
    return this.postService;
  }

  getReactionService() {
    return this.reactionService;
  }

  constructor() {
    this.postService = new PostService();
    this.reactionService = new ReactionService();
  }
}
