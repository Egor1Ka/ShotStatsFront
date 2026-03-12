"use client";

import { useEffect, useState } from "react";

const SEEK_TIME_SECONDS = 1;

const captureFrame = (video: HTMLVideoElement): string => {
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d")?.drawImage(video, 0, 0);
  return canvas.toDataURL("image/jpeg");
};

const createVideoElement = (src: string): HTMLVideoElement => {
  const video = document.createElement("video");
  video.src = src;
  video.muted = true;
  video.preload = "metadata";
  return video;
};

export function useVideoThumbnail(file: File | null) {
  const [thumbnail, setThumbnail] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setThumbnail(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const video = createVideoElement(objectUrl);

    const onSeeked = () => {
      setThumbnail(captureFrame(video));
      URL.revokeObjectURL(objectUrl);
    };

    const onLoadedMetadata = () => {
      video.currentTime = Math.min(SEEK_TIME_SECONDS, video.duration * 0.1);
    };

    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("seeked", onSeeked);

    return () => {
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("seeked", onSeeked);
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  return thumbnail;
}
