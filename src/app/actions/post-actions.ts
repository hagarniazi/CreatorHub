"use server";

import { revalidatePath } from "next/cache";
import { PostSchema } from "@/lib/schemas/post";
import { insertPublishedPost } from "@/lib/posts-store";

export type CreatePostState = {
  success: boolean;
  errors: {
    title?: string[];
    content?: string[];
  };
};

export async function createPost(
  previousState: CreatePostState | null,
  formData: FormData,
): Promise<CreatePostState> {
  const rawData = Object.fromEntries(formData);
  const result = PostSchema.safeParse(rawData);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    };
  }
  await insertPublishedPost(result.data);

  revalidatePath("/dashboard/posts");
  revalidatePath("/blog");

  return {
    success: true,
    errors: {},
  };
}
