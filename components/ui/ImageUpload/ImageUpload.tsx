"use client";

import { useEffect, useRef, useState } from "react";
import { FiUpload, FiX, FiImage } from "react-icons/fi";
import styles from "./ImageUpload.module.css";

type ImageUploadProps = {
  label: string;
  value: File | null;
  onChange: (file: File | null) => void;
  maxSizeKB?: number;
  accept?: string;
};

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

async function prepareImage(file: File, maxBytes: number) {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Please upload a JPG, PNG, WEBP, or GIF.");
  }

  if (file.size > 15 * 1024 * 1024) {
    throw new Error("That image is too large. Please choose one under 15MB.");
  }

  try {
    const bitmap = await createImageBitmap(file);
    const maxEdge = 1600;
    const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    if (!ctx) throw new Error("Could not read that image.");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.82)
    );

    if (!blob) throw new Error("Could not read that image.");

    if (blob.size > maxBytes) {
      throw new Error(
        "That image is still too large after compressing. Try a smaller photo."
      );
    }

    const baseName =
      file.name.replace(/\.[^.]+$/, "").replace(/[^\w.-]+/g, "_") || "reference";

    return new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
  } catch (error) {
    if (
      error instanceof Error &&
      /too large|Please upload|Could not read|still too large/.test(error.message)
    ) {
      throw error;
    }

    if (file.size <= maxBytes && (file.type === "image/jpeg" || file.type === "image/png")) {
      return file;
    }

    throw new Error("Could not read that image. Please try a JPG or PNG.");
  }
}

export default function ImageUpload({
  label,
  value,
  onChange,
  maxSizeKB = 4096,
  accept = "image/jpeg,image/png,image/webp,image/gif",
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const previewUrlRef = useRef<string | null>(null);

  const replacePreview = (next: string | null) => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = next;
    setPreviewUrl(next);
  };

  useEffect(() => {
    if (value || !previewUrlRef.current) return;
    URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = null;
    setPreviewUrl(null);
  }, [value]);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  const handleFile = async (file: File | null) => {
    setError("");

    if (!file) {
      onChange(null);
      replacePreview(null);
      return;
    }

    try {
      const prepared = await prepareImage(file, maxSizeKB * 1024);
      onChange(prepared);
      replacePreview(URL.createObjectURL(prepared));
    } catch (err) {
      onChange(null);
      replacePreview(null);
      setError(err instanceof Error ? err.message : "Could not read that image.");
    }
  };

  const handleRemove = () => {
    void handleFile(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>{label}</span>

      {!value ? (
        <label className={styles.dropzone}>
          <FiUpload />
          <span>
            Click to upload an image
            <small>JPG, PNG, WEBP, or GIF. It is emailed with your order.</small>
          </span>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              event.target.value = "";
              void handleFile(file);
            }}
          />
        </label>
      ) : (
        <div className={styles.previewCard}>
          {previewUrl ? (
            <img
              src={previewUrl}
              alt=""
              className={styles.previewImage}
            />
          ) : (
            <FiImage className={styles.previewFallbackIcon} />
          )}

          <span className={styles.fileName}>{value.name}</span>

          <button
            type="button"
            className={styles.removeButton}
            onClick={handleRemove}
            aria-label="Remove image"
          >
            <FiX />
          </button>
        </div>
      )}

      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
