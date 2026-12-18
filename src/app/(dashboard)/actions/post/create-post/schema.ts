
import { z } from "zod";

export const getPlainText = (html: string) => {
    return html
        .replace(/<[^>]*>/g, "")
        .replace(/&nbsp;|&#160;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&#x27;/g, "'")
        .trim();
};

export const postSchema = z.object({
    title: z
        .string()
        .min(3, "Title must be at least 3 characters")
        .max(150, "Title cannot exceed 150 characters"),

    content: z
        .string()
        .refine(
        (value) => getPlainText(value).length >= 10,
            {
                message: "Content must contain at least 10 characters",
            }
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
