import { TReactionMetadata } from "@/app/(server)/lib/dtos/post.dto";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import React, { HTMLAttributes } from "react";
import ReactionTabList from "./reaction-tab-list";

interface Props extends HTMLAttributes<HTMLButtonElement> {
  initialData: TReactionMetadata;
  postId: string;
  asChild?: boolean;
}

const PostReactionDialog = React.forwardRef<HTMLButtonElement, Props>(
  ({ initialData, postId, asChild, ...props }, ref) => {
    return (
      <Dialog>
        <DialogTrigger asChild={asChild} ref={ref} {...props}></DialogTrigger>
        <DialogContent className="p-4">
          <DialogHeader>
            <DialogTitle className="text-start">
              {initialData.total} Reactions
            </DialogTitle>
          </DialogHeader>

          {/* Reactions Tab here */}
          <ReactionTabList
            initialData={initialData.recentReactions}
            postId={postId}
          />
        </DialogContent>
      </Dialog>
    );
  }
);

PostReactionDialog.displayName = "PostReactionDialog";

export default PostReactionDialog;
