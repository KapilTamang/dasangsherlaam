
"use client";

import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  editSchema,
  type EditFormValues,
} from "../../../actions/post/edit-post/schema";

import { editPost } from "../../../actions/post/edit-post/action";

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

import { Button } from "@/components/ui/button";

import {
  FileText,
  ImagePlus,
  List,
  Upload,
  X,
  RotateCcw,
  Save,
  CircleDashed,
  RadioTower
} from "lucide-react";

import { TfiTimer } from "react-icons/tfi";

import { ImageResizer } from "@/app/(dashboard)/dashboard/_components/image-resizer";
import { TextEditor } from "@/app/(dashboard)/dashboard/_components/text-editor";

import {toast} from "sonner"

import categories from "@/data/category";
import { LoaderDialog } from "@/components/shared/loader-dialog";

import { getPlainText } from "../../../actions/post/edit-post/schema";

import { calculateReadTime } from "@/lib/utils";
import { getStatusOptions, type PostStatus } from "@/lib/utils/post-status";

interface Blog {
    id: number;
    title: string;
    content: string;
    category: string;
    status: PostStatus;
    imageURL: string;
}

interface blogProps {
    blog: Blog
}

export function EditPostForm ({blog}: blogProps) {
    
    const [isLoading, setIsLoading] = React.useState(false);
    
    //Track article image change 
    const [isImageChanged, setIsImageChanged] = React.useState<boolean>(false);

    const [imagePreview, setImagePreview] = React.useState<string | null>(blog.imageURL);

    const [imageProcessing, setImageProcessing] = React.useState(false);

    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const [pendingImage, setPendingImage] = React.useState<File | null>(null);

    const [imageResizerOpen, setImageResizerOpen] = React.useState(false);

    const [readTime, setReadTime] = React.useState<number>(0);


    //Dialog state
    const [isDialogOpen, setIsDialogOpen] = React.useState<boolean>(false);

    //Progress state
    const [progress, setProgress] = React.useState<number>(10);

     //Current blog category id
    const currentCategoryId = categories.find(
        (category) => category.title === blog.category)?.id.toLocaleString();

    // Image crop ratio for post image
    const ratioWidth = 7;
    const ratioHeight = 5;

    // Output image dimensions
    const outputWidth = 1600

    // Calculate output height based on selected ratio
    const outputHeight = Math.round(
        outputWidth * (ratioHeight / ratioWidth)
    );

    React.useEffect(() => {

        if (isLoading) {
            const interval = setInterval(() => {
                setProgress((prev) => Math.min(prev + 20, 90));
            }, 500);

            return () => clearInterval(interval);
        } 
        else {
            const timer = setTimeout(() => {
                setProgress(10);
            }, 1000);

            return () => clearTimeout(timer);
        }
        
    }, [isLoading, progress]);

    const form = useForm<EditFormValues>({
        resolver: zodResolver(editSchema),
        defaultValues: {
            title: blog.title,
            content: blog.content ? blog.content : "",
            categoryId: currentCategoryId,
            image: undefined,
            statusId: blog.status
        },
    });

    //Form dirty states
    const {isDirty} = form.formState;

    //Condition to enable edit/saveChanges button 
    const canEdit = isDirty || isImageChanged

    //Tracking content typing
    const content = useWatch({
        control: form.control,
        name: "content"
    })

    //Track content typing to calculate live read time
    React.useEffect(() => {
        const plainContent = getPlainText(content);

        if(plainContent !== "") {
            setReadTime(calculateReadTime(plainContent))
        }
        else{
            setReadTime(0)
        }
    
    }, [content])

  // Create or save post
    const handleSubmit = async (values: EditFormValues) => {
        setIsLoading(true);
        setIsDialogOpen(true);

        //Simulating API call by adding delay
        const timer =setTimeout(() => {
            React.startTransition(async () => {
                 try {
                    const formData = new FormData();

                    formData.append("title", values.title);
                    formData.append("content", values.content);
                    formData.append("categoryId", values.categoryId);
                    formData.append("statusId", values.statusId)

                    if(isImageChanged && values.image) {
                          formData.append("image", values.image);
                    }

                    const response = await editPost(
                        { success: false, message: "" },
                        formData
                    );

                    if (!response.success) {
                        toast.error(response.message)
                        return;
                    }
                    else {
                        toast.success(response.message)
                        form.setValues(values);
                        return
                    }
                
                } catch (error) {
                    toast.error("Create post error:");

                } 
                finally {
                    setProgress(100);
                    setIsLoading(false);
                    setIsDialogOpen(false);
                }
            });
        }, 3000)
        //Clear timer if the component unmounts before the timer completes
        return () => clearTimeout(timer);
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

    // Discard changes on edit form
    const discardChanges = () => {
        form.reset({
            title: blog.title,
            content: blog.content,
            categoryId: currentCategoryId,
            image: undefined,
            statusId: blog.status
        });

        setImagePreview(blog.imageURL);
        setIsImageChanged(false);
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
        <>
            <LoaderDialog
                isDialogOpen={isDialogOpen}
                IconTitle={Save}
                IconDescription={CircleDashed}
                title="article edit request"
                descriptionBody="Saving article changes..."
                descriptionFooter="Please wait whie article is being saved."
                progress={progress}
            />
            <form
            onSubmit={(e) => e.preventDefault()}
            className="relative flex flex-col px-6 lg:px-10 py-8 lg:py-12 w-full space-y-6 bg-secondary/50 rounded-xl shadow-sm"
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
                    <div className="flex flex-col md:flex-row gap-4 justify-between">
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
                        {/* Status */}
                        <Controller
                        name="statusId"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field>
                                <FieldLabel>Status</FieldLabel>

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
                                            <RadioTower className="w-5 h-5 text-muted-foreground" />
                                            <SelectValue placeholder="Select a category" />
                                        </div>
                                    </SelectTrigger>

                                    <SelectContent>
                                        {getStatusOptions(blog.status).map((option) => (
                                            <SelectItem
                                            key={option.label}
                                            value={option.value}
                                            >
                                                {option.label}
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
                    </div>

                    {/* Article content */}
                    <Controller
                    name="content"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field>
                            <FieldLabel>Article Content</FieldLabel>
                            <TextEditor
                                value={field.value ?? ""}
                                onChange={field.onChange}
                                disabled={isLoading}
                            />
                            <FieldDescription className="flex justify-between">
                                <span>
                                    Format your article using headings, lists, links,
                                    and text formatting. 
                                </span>
                                <span className="flex items-center gap-1 capitalize">
                                    <TfiTimer size={14}/>
                                    <span className="">{readTime}</span> min read
                                </span>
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
                            {
                                imagePreview ?
                                (
                                    <div className="relative w-full">
                                        <img
                                            src={imagePreview}
                                            alt="Article cover"
                                            className="w-full aspect-video object-cover rounded-lg border"
                                        />
                                        {
                                            isImageChanged ? (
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
                                            ):(
                                                <Button
                                                    type="button"
                                                    size="lg"
                                                    variant="secondary"
                                                    className="absolute top-3 right-3 shadow-md"
                                                    onClick={() => fileInputRef.current?.click()}
                                                >
                                                    <ImagePlus className="mr-2 h-4 w-4" />
                                                    Change image
                                                </Button>
                                            )
                                        }
                                    </div>
                                ):(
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
                                )
                            }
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
                                Recommended aspect ratio: {ratioWidth}:{ratioHeight}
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
                            onClick={discardChanges}
                            disabled={isLoading || imageProcessing || !canEdit}
                        >
                            <RotateCcw className="w-4 h-4 mr-2" />
                            Discard Changes
                        </Button>
                        {/* Save changes */}
                        <Button
                        type="button"
                        variant="default"
                        className="w-full sm:w-auto capitalize"
                        disabled={isLoading || imageProcessing || !canEdit}
                        onClick={
                            form.handleSubmit(
                                (values) => {
                                    handleSubmit(values);
                                }
                            )}
                        >
                            <Save className="w-4 h-4 mr-2" />
                            Save Changes
                        </Button>
                    </div>
                </FieldGroup>
                {/* Image resizer component */}
            <ImageResizer
                open={imageResizerOpen}
                image={pendingImage}
                ratioWidth={ratioWidth}
                ratioHeight={ratioHeight}
                outputWidth={outputWidth}
                outputHeight={outputHeight}
                onOpenChange={setImageResizerOpen}
                onApply={(resizedImage) => {
                    form.setValue("image", resizedImage, {
                        shouldValidate: true,
                        shouldDirty: true,
                    });

                    setImagePreview(URL.createObjectURL(resizedImage));
                    //Image changes only if an image resizer is applied
                    setIsImageChanged(true);

                    setImageResizerOpen(false);

                    form.clearErrors("image");
                }}
                />
            </form>
        </>
    );
}
