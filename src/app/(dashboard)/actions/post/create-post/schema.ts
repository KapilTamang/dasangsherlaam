
import { z } from "zod";

export const postSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(150, "Title cannot exceed 150 characters"),

  content: z
    .string()
    .refine(
        (value) =>
        value.replace(/<[^>]*>/g, "").trim().length >= 10,
        "Article content must contain at least 10 characters"
  ),

  categoryId: z
    .string()
    .min(1, "Please select a category"),

  image: z
    .instanceof(File, { message: "Article image is required" })
    .refine(
      (file) => file.size <= 5 * 1024 * 1024,
      "Image must be less than 5MB"
    )
    .refine(
      (file) =>
        ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      "Only JPG, PNG, and WEBP images are allowed"
    ),

  status: z.enum(["draft", "published"]),
});

export type PostFormValues = z.infer<typeof postSchema>;
