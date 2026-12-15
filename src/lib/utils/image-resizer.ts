
export type CropArea = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type ResizeImageOptions = {
  crop: CropArea;
  outputWidth?: number;
  outputHeight?: number;
  quality?: number;
  format?: "image/webp" | "image/jpeg" | "image/png";
};

export async function resizeImage(image: File, options: ResizeImageOptions): Promise<File> {
    const {
        crop,
        outputWidth = 1600,
        outputHeight = 900,
        quality = 0.85,
        format = "image/webp",
    } = options;

    const bitmap = await createImageBitmap(image);

    try {
        const canvas = document.createElement("canvas");

        canvas.width = outputWidth;
        canvas.height = outputHeight;

        const context = canvas.getContext("2d");

        if (!context) {
            throw new Error("Unable to initialize image canvas");
        }

        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";

        context.drawImage(
            bitmap,
            crop.x,
            crop.y,
            crop.width,
            crop.height,
            0,
            0,
            outputWidth,
            outputHeight
        );

        const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob(
                (result) => {
                    if (result) resolve(result);
                    else reject(new Error("Image resizing failed"));
                },
                format,
                format === "image/png" ? undefined : quality
            );
        });

        const extension =
            format === "image/jpeg"
                ? "jpg"
                : format === "image/png"
                ? "png"
                : "webp";

        const filename = image.name.replace(/\.[^/.]+$/, "") + "." + extension;

        return new File([blob], filename, {
            type: format,
            lastModified: Date.now(),
        });
    } 
    finally {
        bitmap.close();
    }
}
