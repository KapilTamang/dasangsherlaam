"use client";

import * as React from "react";
import Cropper, { type Area } from "react-easy-crop";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

import {
  ImagePlus,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Check,
  Loader2,
} from "lucide-react";

import { resizeImage } from "@/lib/utils/image-resizer";

type ImageResizerProps = {
    open: boolean;
    image: File | null;
    onOpenChange: (open: boolean) => void;
    onApply: (file: File) => void;
};

export function ImageResizer({
    open,
    image,
    onOpenChange,
    onApply,
}: ImageResizerProps) {
    const [imageUrl, setImageUrl] = React.useState("");
    const [crop, setCrop] = React.useState({ x: 0, y: 0 });
    const [zoom, setZoom] = React.useState(1);
    const [croppedArea, setCroppedArea] =
    React.useState<Area | null>(null);

    const [isProcessing, setIsProcessing] = React.useState(false);

    React.useEffect(() => {
        if (!image || !open) {
            setImageUrl("");
            return;
        }

        const url = URL.createObjectURL(image);
        setImageUrl(url);

        return () => URL.revokeObjectURL(url);
    }, [image, open]);

    const handleCropComplete = React.useCallback(
        (_area: Area, areaPixels: Area) => {
            setCroppedArea(areaPixels);
        },[]
    );

    const handleReset = () => {
        setCrop({ x: 0, y: 0 });
        setZoom(1);
    };

    const handleApply = async () => {
        if (!image || !croppedArea) return;

        setIsProcessing(true);

        try {
            const resizedImage = await resizeImage(image, {
                crop: croppedArea,
                outputWidth: 1600,
                outputHeight: 900,
                quality: 0.85,
                format: "image/webp",
            });

            onApply(resizedImage);
            onOpenChange(false);
        } 
        catch (error) {
            console.error("Image processing failed:", error);
        } 
        finally {
            setIsProcessing(false);
        }
    };

    if (!image) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <ImagePlus className="w-5 h-5 text-primary" />
                        Resize Article Image
                    </DialogTitle>
                    <DialogDescription>
                        Drag the image to adjust its position and use zoom
                        to frame your article cover.
                    </DialogDescription>
                </DialogHeader>
                {/* Crop area */}
                <div className="relative w-full h-87.5overflow-hidden rounded-lg bg-black">
                    {
                        imageUrl && (
                            <Cropper
                            image={imageUrl}
                            crop={crop}
                            zoom={zoom}
                            aspect={16 / 9}
                            onCropChange={setCrop}
                            onZoomChange={setZoom}
                            onCropComplete={handleCropComplete}
                            restrictPosition
                            />
                        )
                    }
                </div>
                {/* Zoom controls */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium flex items-center gap-2">
                            <ZoomOut className="w-4 h-4" />
                            Zoom
                        </span>
                        <span className="text-sm text-muted-foreground">
                            {zoom.toFixed(1)}x
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <ZoomOut className="w-4 h-4 text-muted-foreground" />
                        <Slider
                        min={1}
                        max={3}
                        step={0.1}
                        value={[zoom]}
                        onValueChange={(value) => setZoom(value[0])}
                        />
                        <ZoomIn className="w-4 h-4 text-muted-foreground" />
                    </div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Output: 1600 × 900px</span>
                    <span>16:9 aspect ratio</span>
                </div>
                <DialogFooter>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        disabled={isProcessing}
                    >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset Crop
                    </Button>
                    <Button
                        type="button"
                        onClick={handleApply}
                        disabled={!croppedArea || isProcessing}
                    >
                        {
                            isProcessing ? 
                            (
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            ) : 
                            (
                                <Check className="w-4 h-4 mr-2" />
                            )
                        }
                        Apply Image
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
