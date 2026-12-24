"use client";
import type { CreatePostState } from "@/app/actions/post-actions";
import { useActionState, useOptimistic } from "react";
import { createPost } from "@/app/actions/post-actions";
import { SubmitButton } from "./submit-button";
import type { StoredPost } from "@/lib/posts-store";

type CreatePostFormProps = {
  initialPosts: StoredPost[];
};

export function CreatePostForm({ initialPosts }: CreatePostFormProps) {
  const [state, formAction] = useActionState<CreatePostState | null, FormData>(
    createPost,
    null,
  );

  const [optimisticPosts, addOptimisticPost] = useOptimistic(
    initialPosts,
    (currentPosts, newPost: StoredPost) => [newPost, ...currentPosts],
  );

  async function handleSubmit(formData: FormData) {
    const optimisticPost: StoredPost = {
      id: Date.now(),
      title: String(formData.get("title")),
      content: String(formData.get("content")),
      createdAt: new Date().toISOString(),
      isPending: true,
    };

    addOptimisticPost(optimisticPost);

    await formAction(formData);
  }

  return (
    <div className="space-y-10">
      <form
        action={handleSubmit}
        noValidate
        className="space-y-5 rounded-xl border p-6"
      >
        <div>
          <label htmlFor="title" className="mb-2 block font-medium">
            Post Title
          </label>

          <input
            id="title"
            name="title"
            type="text"
            required
            minLength={3}
            maxLength={100}
            className="w-full rounded-lg border p-3"
            placeholder="Enter post title"
          />

          {state?.errors?.title && (
            <p className="mt-2 text-sm text-red-600">{state.errors.title[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="content" className="mb-2 block font-medium">
            Post Content
          </label>

          <textarea
            id="content"
            name="content"
            required
            minLength={10}
            rows={5}
            className="w-full rounded-lg border p-3"
            placeholder="Write your post..."
          />

          {state?.errors?.content && (
            <p className="mt-2 text-sm text-red-600">
              {state.errors.content[0]}
            </p>
          )}
        </div>

        {state?.success && (
          <p className="text-sm text-green-600">Post published successfully!</p>
        )}

        <SubmitButton />
      </form>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Published Posts</h2>

        <div className="space-y-4">
          {optimisticPosts.map((post) => (
            <article
              key={post.id}
              className={`rounded-xl border p-5 ${
                post.isPending ? "opacity-50" : ""
              }`}
            >
              <h3 className="font-semibold">{post.title}</h3>
              {post.isPending && (
                <p className="text-sm text-blue-600">Saving...</p>
              )}
              <p className="mt-2 text-gray-600">{post.content}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
