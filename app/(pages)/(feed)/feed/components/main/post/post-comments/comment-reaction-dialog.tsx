import { TReactionMetadata } from "@/app/(server)/lib/dtos/post.dto";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import React, { HTMLAttributes, useMemo } from "react";
import ReactionTabList from "./reaction-tab-list";
import { useCommentReactions } from "./hooks/use-comment-reactions";

interface Props extends HTMLAttributes<HTMLButtonElement> {
  initialData: TReactionMetadata;
  commentId: string;
  asChild?: boolean;
}

export default function CommentReactionDialog({
  initialData,
  commentId,
}: Props) {
  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
  } = useCommentReactions({ commentId });

  const totalReactions = useMemo(
    () => (data ? data.pages[0].totalElements : initialData.total),
    [data, initialData]
  );
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="_total_reactions">
          <div className="_total_react">
            <span className="_reaction_like">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="feather feather-thumbs-up"
              >
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
              </svg>
            </span>
          </div>
          <span className="_total">{totalReactions}</span>
        </div>
      </DialogTrigger>
      <DialogContent className="p-4">
        <DialogHeader>
          <DialogTitle className="text-start">
            {totalReactions} Reactions
          </DialogTitle>
        </DialogHeader>

        {/* Reactions Tab here */}
        <ReactionTabList commentId={commentId} />
      </DialogContent>
    </Dialog>
  );
}
