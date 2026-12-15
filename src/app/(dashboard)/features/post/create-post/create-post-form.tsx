
"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  postSchema,
  type PostFormValues,
} from "../../../actions/post/create-post/schema";

import { createPost } from "../../../actions/post/create-post/action";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";

import {
  InputGroup,
  InputGroupInput,
} from "@/components/ui/input-group";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import {
  FileText,
  ImagePlus,
  List,
  Send,
  Upload,
  X,
  RotateCcw,
  Save,
  Loader2,
} from "lucide-react";

import { ImageResizer } from "@/app/(dashboard)/dashboard/_components/image-resizer";
import { TextEditor } from "@/app/(dashboard)/dashboard/_components/text-editor";

import {toast} from "sonner"

import categories from "@/data/category";


// Resize image before uploading
async function resizeImage(
    file: File,
    maxWidth = 1600,
    maxHeight = 1200,
    quality = 0.85
): Promise<File> {
    const bitmap = await createImageBitmap(file);

    const scale = Math.min(
        1,
        maxWidth / bitmap.width,
        maxHeight / bitmap.height
    );

const width = Math.round(bitmap.width * scale);
const height = Math.round(bitmap.height * scale);

const canvas = document.createElement("canvas");
canvas.width = width;
canvas.height = height;

const context = canvas.getContext("2d");

if (!context) {
    bitmap.close();
    throw new Error("Unable to resize image");
}

context.drawImage(bitmap, 0, 0, width, height);
bitmap.close();

const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
        (result) => {
            if (result) resolve(result);
            else reject(new Error("Image compression failed"));
        },
        "image/webp",
        quality
    );
});

const fileName = file.name.replace(/\.[^/.]+$/, "") + ".webp";

return new File([blob], fileName, {
    type: "image/webp",
    lastModified: Date.now(),
});
}

export function CreatePostForm() {
    const [isLoading, setIsLoading] = React.useState(false);

    const [loadingStatus, setLoadingStatus] = React.useState<"draft" | "published" | null>(null);

    const [imagePreview, setImagePreview] = React.useState<string | null>(null);

    const [imageProcessing, setImageProcessing] = React.useState(false);

    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const [pendingImage, setPendingImage] = React.useState<File | null>(null);

    const [imageResizerOpen, setImageResizerOpen] = React.useState(false);

    const form = useForm<PostFormValues>({
        resolver: zodResolver(postSchema),
        defaultValues: {
            title: "",
            content: "",
            categoryId: "",
            image: undefined,
            status: "draft"
        },
    });

  // Create or save post
    const handleSubmit = async (values: PostFormValues, status: "draft" | "published") => {
        setIsLoading(true);
        setLoadingStatus(status);

        try {
            const formData = new FormData();

            formData.append("title", values.title);
            formData.append("content", values.content);
            formData.append("categoryId", values.categoryId);
            formData.append("image", values.image);
            formData.append("status", status)

            const response = await createPost(
                { success: false, message: "" },
                formData
            );

            if (!response.success) {
                toast.error(response.message)
                resetForm();
                return;
            }
            else {
                toast.success(response.message)
                resetForm();
                return
            }
           
        } catch (error) {
            toast.error("Create post error:");
        } 
        finally {
            setIsLoading(false);
            setLoadingStatus(status);
        }
    };

    // Image selection and resizing
    const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            form.setError("image", {
                message: "Only JPG, PNG and WEBP images are allowed",
            });
            event.target.value = "";
            return;
        }

        setImageProcessing(true);
        form.clearErrors("image");

        try {
            const resizedFile = await resizeImage(file);

            form.setValue("image", resizedFile, {
                shouldValidate: true,
                shouldDirty: true,
            });

            setImagePreview(URL.createObjectURL(resizedFile));

        } catch (error) {
            form.setError("image", {
                message: "Unable to process image. Please try another image.",
            });
            console.error(error);
        } finally {
            setImageProcessing(false);
        }
    };

    // Remove selected image
    const removeImage = () => {
        form.resetField("image");
        setImagePreview(null);
        setPendingImage(null);
        setImageResizerOpen(false);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Reset entire form
    const resetForm = () => {
        form.reset({
            title: "",
            content: "",
            categoryId: "",
            image: undefined,
            status: "draft"
        });

        setImagePreview(null);
        setPendingImage(null);
        setImageResizerOpen(false);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Clean up preview URL
    React.useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    return (
        <form
        onSubmit={(e) => e.preventDefault()}
        className="relative flex flex-col px-6 lg:px-10 py-8 lg:py-12 w-full space-y-6 bg-secondary/40 rounded-xl shadow-sm"
        >
            <FieldGroup>

                {/* Article title */}
                <Controller
                name="title"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field>
                        <FieldLabel htmlFor={field.name}>
                            Article Title
                        </FieldLabel>

                        <InputGroup className="h-auto group relative">
                            <InputGroupInput
                            {...field}
                            id={field.name}
                            className="pl-10"
                            aria-invalid={fieldState.invalid}
                            placeholder="Enter title"
                            disabled={isLoading}
                            />

                            <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary duration-300" />
                        </InputGroup>

                        <FieldError>
                            {fieldState.error?.message}
                        </FieldError>
                    </Field>
                )}
                />

                {/* Category */}
                <Controller
                name="categoryId"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field>
                        <FieldLabel>Article Category</FieldLabel>

                        <Select
                            value={field.value}
                            onValueChange={field.onChange}
                            disabled={isLoading}
                        >
                            <SelectTrigger
                            className="w-full"
                            aria-invalid={fieldState.invalid}
                            >
                                <div className="flex items-center gap-2">
                                    <List className="w-5 h-5 text-muted-foreground" />
                                    <SelectValue placeholder="Select a category" />
                                </div>
                            </SelectTrigger>

                            <SelectContent>
                                {categories.map((category) => (
                                    <SelectItem
                                    key={category.id}
                                    value={category.id.toLocaleString()}
                                    >
                                        {category.title}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <FieldError>
                            {fieldState.error?.message}
                        </FieldError>
                    </Field>
                )}
                />

                {/* Article content */}
                <Controller
                name="content"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field>
                        <FieldLabel>Article Content</FieldLabel>
                        <TextEditor
                            value={field.value}
                            onChange={field.onChange}
                            disabled={isLoading}
                        />
                        <FieldDescription>
                            Format your article using headings, lists, links,
                            and text formatting.
                        </FieldDescription>
                        <FieldError>
                            {fieldState.error?.message}
                        </FieldError>
                    </Field>
                )}
                />

                {/* Article image */}
                <Controller
                name="image"
                control={form.control}
                render={({ fieldState }) => (
                    <Field>
                        <FieldLabel>Article Cover Image</FieldLabel>

                        {imagePreview ? (
                            <div className="relative w-full">
                                <img
                                    src={imagePreview}
                                    alt="Article cover"
                                    className="w-full aspect-video object-cover rounded-lg border"
                                />
                                <div className="absolute top-2 right-2 flex gap-2">
                                    <Button
                                    type="button"
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => setImageResizerOpen(true)}
                                    disabled={isLoading}
                                    >
                                        <ImagePlus className="w-4 h-4 mr-1" />
                                        Crop
                                    </Button>
                                    <Button
                                    type="button"
                                    variant="destructive"
                                    size="icon"
                                    onClick={removeImage}
                                    disabled={isLoading}
                                    >
                                        <X className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div
                            onClick={() => fileInputRef.current?.click()}
                            className="flex flex-col items-center justify-center gap-3 w-full min-h-48 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary hover:bg-accent/50 duration-300"
                            >
                                <ImagePlus className="w-8 h-8 text-primary" />
                                <div className="text-center">
                                    <p className="font-semibold text-sm">
                                        Upload article image
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        JPG, PNG or WEBP
                                    </p>
                                </div>
                                <Button type="button" variant="secondary" size="sm" tabIndex={-1}>
                                    <Upload className="w-4 h-4 mr-2" />
                                    Browse Image
                                </Button>
                            </div>
                        )}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            disabled={isLoading}
                            onChange={(event) => {
                                const file = event.target.files?.[0];

                                if (!file) return;

                                if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
                                    form.setError("image", {
                                        message: "Only JPG, PNG and WEBP are allowed",
                                    });

                                    event.target.value = "";
                                    return;
                                }
                                setPendingImage(file);
                                setImageResizerOpen(true);
                            }}
                        />
                        <FieldDescription>
                            Recommended aspect ratio: 16:9.
                        </FieldDescription>
                        <FieldError>
                            {fieldState.error?.message}
                        </FieldError>
                    </Field>
                )}
                />
                <FieldSeparator />
                {/* Form actions */}
                <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                    {/* Reset */}
                    <Button
                        type="button"
                        variant="outline"
                        className="w-full sm:w-auto"
                        onClick={resetForm}
                        disabled={isLoading || imageProcessing}
                    >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset Form
                    </Button>
                    {/* Save draft and publish */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                        <Button
                        type="button"
                        variant="outline"
                        className="w-full sm:w-auto"
                        disabled={isLoading || imageProcessing}
                        onClick={form.handleSubmit((values) =>
                                handleSubmit(values, "draft")
                            )}
                            >
                            {
                                loadingStatus === "draft" ? (
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                ) : (
                                    <Save className="w-4 h-4 mr-2" />
                                )
                            }
                            Save as Draft
                        </Button>
                        <Button
                        type="button"
                        variant="default"
                        className="w-full sm:w-auto capitalize"
                        disabled={isLoading || imageProcessing}
                        onClick={form.handleSubmit((values) =>
                                handleSubmit(values, "published")
                            )}
                            >
                            {
                                loadingStatus === "published" ? (
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                ) : (
                                    <Send className="w-4 h-4 mr-2" />
                                )
                            }
                            Publish
                        </Button>
                    </div>
                </div>
            </FieldGroup>
            {/* Image resizer component */}
           <ImageResizer
            open={imageResizerOpen}
            image={pendingImage}
            onOpenChange={setImageResizerOpen}
            onApply={(resizedImage) => {
                form.setValue("image", resizedImage, {
                    shouldValidate: true,
                    shouldDirty: true,
                });

                setImagePreview(URL.createObjectURL(resizedImage));

                setPendingImage(null);
                setImageResizerOpen(false);

                form.clearErrors("image");
            }}
            />
        </form>
    );
}
