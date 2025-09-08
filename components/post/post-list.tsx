"use client";

import { Post } from "@/types";
import PostItem from "./post-item";
import { Fragment, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import ReplyModal from "./reply-dialog";
import LoginAlertDialog from "../global/login-alert-dialog";

type PostListProps = {
  posts: Post[];
};

function PostList({ posts }: PostListProps) {
  const [openedReply, setOpendedPost] = useState<Post | null>(null);
  const [showLoginAlert, setShowLoginAlert] = useState(false);

  const { user } = useAuth();

  function handleOpenReplyModal(reply: Post | null) {
    if (user) setOpendedPost(reply);
    else setShowLoginAlert(true);
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        {posts.map((post, i) => (
          <PostItem
            key={i}
            post={post}
            level={0}
            showLoginAlert={showLoginAlert}
            setShowLoginAlert={setShowLoginAlert}
            openedReply={openedReply}
            handleOpenReplyModal={handleOpenReplyModal}
          />
        ))}
      </div>

      {openedReply && (
        <ReplyModal
          isOpen={!!openedReply}
          onOpenChange={() => handleOpenReplyModal(null)}
          post={openedReply}
        />
      )}
      <LoginAlertDialog
        isOpen={showLoginAlert}
        onOpenChange={setShowLoginAlert}
        description={`You're not logged in! Login to create and post your comments`}
      />
    </>
  );
}

export default PostList;
