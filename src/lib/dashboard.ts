import { cacheLife, cacheTag } from "next/cache";

export async function getUserStats() {
  "use cache";
  cacheLife("minutes");
  cacheTag("dashboard-stats");

  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    totalPosts: 24,
    totalViews: 1250,
    totalComments: 86,
    totalCreators: 12,
  };
}
