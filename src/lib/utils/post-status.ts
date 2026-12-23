export type PostStatus = "draft" | "published" | "archived";

const statusTransitions: Record<PostStatus, PostStatus[]> = {
  draft: ["draft", "published"],
  published: ["published", "archived"],
  archived: ["archived", "published"],
};

export function getStatusOptions(status: PostStatus) {
  return statusTransitions[status].map((value) => ({
    label: value.charAt(0).toUpperCase() + value.slice(1),
    value,
  }));
}