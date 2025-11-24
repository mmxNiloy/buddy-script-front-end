import { PostService, ReactionService, CommentService } from "./services";

export default class ApiProvider {
  // Services
  private postService: PostService;
  private reactionService: ReactionService;
  private commentService: CommentService;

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

  getCommentService() {
    return this.commentService;
  }

  constructor() {
    this.postService = new PostService();
    this.reactionService = new ReactionService();
    this.commentService = new CommentService();
  }
}
