import type { PostFormValues } from "@/lib/schemas/post";

export type StoredPost = PostFormValues & {
  id: number;
  createdAt: string;
  isPending?: boolean;
};

let posts: StoredPost[] = [];

export async function insertPublishedPost(post: PostFormValues) {
  const newPost: StoredPost = {
    id: Date.now(),
    ...post,
    createdAt: new Date().toISOString(),
  };

  posts.unshift(newPost);

  return newPost;
}

export async function getPublishedPosts() {
  return posts;
}
