"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { FiUpload, FiX, FiImage } from "react-icons/fi";
import styles from "./ImageUpload.module.css";

type ImageUploadProps = {
  label: string;
  value: File | null;
  onChange: (file: File | null) => void;
  maxSizeKB?: number; // default 500KB
  accept?: string;
};

export default function ImageUpload({
  label,
  value,
  onChange,
  maxSizeKB = 500,
  accept = "image/*",
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFile = (file: File | null) => {
    setError("");

    if (!file) {
      onChange(null);
      setPreviewUrl(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file.");
      return;
    }

    if (file.size > maxSizeKB * 1024) {
      setError(
        `Image is too large — please keep it under ${maxSizeKB}KB.`
      );
      return;
    }

    onChange(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemove = () => {
    handleFile(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>{label}</span>

      {!value ? (
        <label className={styles.dropzone}>
          <FiUpload />
          <span>Click to upload an image</span>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={(e) =>
              handleFile(e.target.files?.[0] ?? null)
            }
          />
        </label>
      ) : (
        <div className={styles.previewCard}>
          {previewUrl ? (
            <Image
              src={previewUrl}
              alt={value.name}
              width={48}
              height={48}
              className={styles.previewImage}
              unoptimized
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