"use client";

import { formatDistanceToNow, formatRelative } from "date-fns";
import { Post } from "@/types";
import { cn } from "@/lib/utils";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type PostItemProps = {
  post: Post;
  level: number;

  showLoginAlert: boolean;
  setShowLoginAlert: React.Dispatch<React.SetStateAction<boolean>>;
  openedReply: Post | null;
  handleOpenReplyModal: (value: Post | null) => void;
};

function PostItem({
  post,
  level,
  showLoginAlert,
  setShowLoginAlert,
  openedReply,
  handleOpenReplyModal,
}: PostItemProps) {
  const isMainPost = level === 0;

  return (
    <div className={cn("flex flex-col", { "ml-4": level > 0 })}>
      <div
        className={cn(
          "rounded-3xl border bg-white",
          isMainPost ? "shadow-sm" : "bg-gray-50",
        )}
      >
        <div className="text-muted-forground flex items-center justify-between border-b p-3 text-xs">
          <div className="flex items-center gap-2">
            <Avatar className={cn(isMainPost ? "size-7" : "size-5")}>
              <AvatarImage
                src={`https://api.dicebear.com/9.x/avataaars-neutral/svg?seed=${post.username}`}
              />
              <AvatarFallback>
                {post.username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span
              className={cn(isMainPost ? "text-sm font-semibold" : "text-xs")}
            >
              {post.username}
            </span>
          </div>
          <span>
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </span>
        </div>

        {/* Body & footer */}
        <div className="p-3">
          <div className={cn(isMainPost ? "text-base font-medium" : "text-sm")}>
            {Math.round(post.number * 100) / 100}
          </div>

          <button
            className="text-muted-forground mt-2 cursor-pointer text-xs"
            onClick={() => handleOpenReplyModal(post)}
          >
            Reply
          </button>
        </div>
      </div>

      {/* Nested comments */}
      {post.comments?.length > 0 && (
        <div className="mt-3 flex flex-col space-y-3">
          {post.comments.map((comment) => (
            <PostItem
              key={comment.id}
              post={comment}
              level={level + 1}
              handleOpenReplyModal={handleOpenReplyModal}
              showLoginAlert={showLoginAlert}
              setShowLoginAlert={setShowLoginAlert}
              openedReply={openedReply}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default PostItem;
