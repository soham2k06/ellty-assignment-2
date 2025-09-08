import { cookies } from "next/headers";
import CreatePost from "@/components/post/create-post";
import PostList from "@/components/post/post-list";
import AppHeader from "@/components/layout/app-header";
import { axiosInstance } from "@/services/axios";

export const revalidate = 60; // revalidate this page every 60 seconds

export default async function NumberPostPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("user")?.value;

  const posts = await axiosInstance.get("/post", {
    headers: { Authorization: `Bearer ${token}` },
  });

  return (
    <>
      <AppHeader />
      <div className="mx-auto mt-16 max-w-2xl px-4">
        <CreatePost />
        <PostList posts={posts.data.data ?? []} />
      </div>
    </>
  );
}
