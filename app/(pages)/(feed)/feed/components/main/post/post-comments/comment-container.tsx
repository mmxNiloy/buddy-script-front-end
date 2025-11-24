import { TCommentDto } from "@/app/(server)/lib/dtos/post.dto";
import Link from "next/link";
import TimeAgo from "timeago-react";
import CommentReplyForm from "./comment-reply-form";
import CommentReplySection from "./comment-reply-section";
import CommentLikeButton from "./comment-like-button";
import CommentReactionDialog from "./comment-reaction-dialog";

type Props = {
  comment: TCommentDto;
  isTerminal?: boolean;
};

export default function CommentContainer({ comment, isTerminal }: Props) {
  return (
    <div className="_comment_main">
      <div className="_comment_image">
        <a href="profile.html" className="_comment_image_link">
          <img
            src={comment.user.avatarUrl ?? "/assets/images/avatar.png"}
            alt=""
            className="_comment_img1"
          />
        </a>
      </div>
      <div className="_comment_area">
        <div className="_comment_details">
          <div className="_comment_details_top">
            <div className="_comment_name">
              <a href="profile.html ">
                <h4 className="_comment_name_title">
                  {comment.user.displayName}
                </h4>
              </a>
            </div>
          </div>
          <div className="_comment_status">
            <p className="_comment_status_text">
              <span>{comment.content}</span>
            </p>
          </div>
          <CommentReactionDialog
            asChild
            initialData={comment.metadata.reactions}
            commentId={comment.id}
          />
          {/* Comment actions */}
          <div className="_comment_reply">
            <div className="_comment_reply_num">
              <ul className="_comment_reply_list">
                <li>
                  <CommentLikeButton commentId={comment.id} />.
                </li>
                {!isTerminal && (
                  <li>
                    <Link href={`#comment-reply-input-${comment.id}`} passHref>
                      <span>Reply.</span>
                    </Link>
                  </li>
                )}
                <li>
                  <span>Share</span>
                </li>
                <li>
                  <span className="_time_link">
                    .<TimeAgo live={false} datetime={comment.createdAt} />
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {!isTerminal && <CommentReplyForm commentId={comment.id} />}
        {/* Reply list here */}
        <CommentReplySection isTerminal comment={comment} />
      </div>
    </div>
  );
}
