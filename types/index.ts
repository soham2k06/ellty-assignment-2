type Post = {
  id: number;
  number: number;
  comments: Post[];
  username: string;
  postId: string;
  createdAt: string;
  updatedAt: string;
};

export type { Post };
