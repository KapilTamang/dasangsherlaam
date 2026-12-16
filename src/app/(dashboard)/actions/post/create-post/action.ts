
"use server";

import { postSchema } from "./schema";
import { z } from "zod";

export type PostActionResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function createPost(
  _prevState: PostActionResponse,
  formData: FormData
): Promise<PostActionResponse> {
  try {
    const rawData = {
      title: formData.get("title"),
      content: formData.get("content"),
      categoryId: formData.get("categoryId"),
      image: formData.get("image"),
      status:formData.get("status")
    };

    const validatedFields = postSchema.safeParse(rawData);

    if (!validatedFields.success) {
      return {
        success: false,
        message: "Please correct the form errors.",
        errors: z.flattenError(validatedFields.error).fieldErrors as Record<
          string,
          string[]
        >,
      };
    }

    const { title, content, categoryId, image, status } = validatedFields.data;

    // Upload image to your storage provider.
    // Example: Upload to Cloudinary, S3, or Supabase Storage.
    const imageBuffer = Buffer.from(await image.arrayBuffer());

    // TODO: Upload imageBuffer to your storage provider.
    // const imageUrl = await uploadImage(imageBuffer);

    // TODO: Save post to database using Prisma/Drizzle.
    // await prisma.post.create({
    //   data: {
    //     title,
    //     content,
    //     categoryId,
    //     image: imageUrl,
    //   },
    // });

    return {
        success: true,
        message: status === "draft" ? "Article saved as draft successfully!" : "Article published successfully!"
    };
    
  } catch (error) {
        return {
            success: false,
            message: "Something went wrong while creating the post.",
        };
    }
}
