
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
    ratioWidth: number;
    ratioHeight: number;
    outputWidth: number;
    outputHeight: number;
};

export function ImageResizer({open, image, onOpenChange, onApply, ratioWidth, ratioHeight, outputHeight, outputWidth}: ImageResizerProps) {
    const [imageUrl, setImageUrl] = React.useState<string | null>(null);

    const [crop, setCrop] = React.useState({ x: 0, y: 0 });
    const [zoom, setZoom] = React.useState(1);

    const [croppedArea, setCroppedArea] = React.useState<Area | null>(null);

    const [isProcessing, setIsProcessing] = React.useState(false);

    // Generate image URL whenever selected file changes
    React.useEffect(() => {
        if (!image || !open) {
            setImageUrl(null);
            setCroppedArea(null);
            return;
        }

        const objectUrl = URL.createObjectURL(image);

        setImageUrl(objectUrl);

        // Reset crop when selecting another image
        setCrop({ x: 0, y: 0 });
        setZoom(1);
        setCroppedArea(null);

        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [image, open]);

    const handleCropComplete = React.useCallback(
        (_area: Area, areaPixels: Area) => {
            setCroppedArea(areaPixels);
           },
        []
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
                outputWidth: outputWidth,
                outputHeight: outputHeight,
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

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <ImagePlus className="w-5 h-5 text-primary" />
                        Resize Article Image
                    </DialogTitle>
                    <DialogDescription>
                        Drag and zoom your image to adjust its position.
                    </DialogDescription>
                </DialogHeader>
                {/* Image cropper */}
                <div className="relative w-full h-87.5 overflow-hidden rounded-lg bg-black">
                    {!imageUrl && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Loader2 className="w-8 h-8 animate-spin text-white" />
                        </div>
                    )}

                    {imageUrl && (
                        <Cropper
                        key={imageUrl}
                        image={imageUrl}
                        crop={crop}
                        zoom={zoom}
                        aspect={ratioWidth/ratioHeight}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={handleCropComplete}
                        restrictPosition
                        showGrid
                        />
                    )}
                </div>
                {/* Zoom */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Zoom</span>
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
                    <span>{outputWidth}x{outputHeight} px</span>
                    <span>{ratioWidth}:{ratioHeight} aspect ratio</span>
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
                        disabled={!imageUrl || !croppedArea || isProcessing}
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
