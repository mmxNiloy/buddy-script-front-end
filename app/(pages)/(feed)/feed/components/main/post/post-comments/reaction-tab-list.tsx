"use client";

import React, { useMemo } from "react";
import { TReactionDto } from "@/app/(server)/lib/dtos/post.dto";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useCommentReactions } from "./hooks/use-comment-reactions";
import ReactionList from "../post-summary/reaction-list";

type Props = {
  commentId: string;
};

export default function ReactionTabList({ commentId }: Props) {
  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
  } = useCommentReactions({ commentId });

  const allReactions = useMemo(
    () => data?.pages.map((group) => group.content).flat() ?? [],
    [data]
  );
  //   const likes = useMemo(
  //     () => allReactions.filter((reaction) => reaction.type === "LIKE"),
  //     [allReactions]
  //   );
  //   const loves = useMemo(
  //     () => allReactions.filter((reaction) => reaction.type === "LOVE"),
  //     [allReactions]
  //   );
  //   const hahas = useMemo(
  //     () => allReactions.filter((reaction) => reaction.type === "HAHA"),
  //     [allReactions]
  //   );
  return (
    <Tabs className="w-full" defaultValue="all-reactions">
      <TabsList className="w-full bg-transparent">
        <TabsTrigger
          value="all-reactions"
          className="data-[state=active]:bg-blue-500 data-[state=active]:text-white border-0"
        >
          All Reactions
        </TabsTrigger>
        {/* <TabsTrigger
          value="likes"
          className="data-[state=active]:bg-blue-500 data-[state=active]:text-white border-0"
        >
          👍Likes
        </TabsTrigger>
        <TabsTrigger
          value="loves"
          className="data-[state=active]:bg-blue-500 data-[state=active]:text-white border-0"
        >
          ❤️Loves
        </TabsTrigger>
        <TabsTrigger
          value="hahas"
          className="data-[state=active]:bg-blue-500 data-[state=active]:text-white border-0"
        >
          😂Hahas
        </TabsTrigger> */}
      </TabsList>

      <ScrollArea className="h-[45vh]">
        <TabsContent value="all-reactions">
          <ReactionList reactions={allReactions} isLoading={isLoading} />
        </TabsContent>

        {/* <TabsContent value="likes">
          <ReactionList reactions={likes} isLoading={isLoading} />
        </TabsContent>

        <TabsContent value="loves">
          <ReactionList reactions={loves} isLoading={isLoading} />
        </TabsContent>

        <TabsContent value="hahas">
          <ReactionList reactions={hahas} isLoading={isLoading} />
        </TabsContent> */}
      </ScrollArea>

      <div className="w-full flex items-center justify-center">
        <Button
          className="cursor-pointer hover:underline"
          variant="link"
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetching}
        >
          {isFetchingNextPage
            ? "Loading more..."
            : hasNextPage
            ? "Load More"
            : "Nothing more to load"}
        </Button>
      </div>
    </Tabs>
  );
}
