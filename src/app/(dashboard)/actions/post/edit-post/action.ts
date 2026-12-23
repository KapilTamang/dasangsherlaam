"use server";

import { editSchema } from "./schema";
import { z } from "zod";

export type EditActionResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function editPost(
  _prevState: EditActionResponse,
  formData: FormData
): Promise<EditActionResponse> {
  try {
    const rawData = {
      title: formData.get("title"),
      content: formData.get("content"),
      categoryId: formData.get("categoryId"),
      image: formData.get("image") || undefined,
      statusId:formData.get("statusId")
    };

    const validatedFields = editSchema.safeParse(rawData);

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

    const { title, content, categoryId, image, statusId } = validatedFields.data;

    // Upload image to your storage provider.
    // Example: Upload to Cloudinary, S3, or Supabase Storage.

    if(image) {
        const imageBuffer = Buffer.from(await image.arrayBuffer());
    }
    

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
        message: "Edit success"
    };
    
  } catch (error) {
        return {
            success: false,
            message: "Something went wrong while creating the post.",
        };
    }
}
