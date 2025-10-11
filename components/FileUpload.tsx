"use client";

import type { OurFileRouter } from "@/app/api/uploadthing/core";
import { UploadDropzone } from "@uploadthing/react";

import { FileIcon, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type FileUploadProps = {
  endpoint: keyof OurFileRouter;
  value: string;
  onChange: (url?: string) => void;
};

export default function FileUpload({
  endpoint,
  value,
  onChange,
}: FileUploadProps) {
  const [fileType, setFileType] = useState<string>("");

  const isImage = fileType.startsWith("image/");
  const isPdf = fileType === "application/pdf";

  if (value && isImage) {
    return (
      <div className="relative h-20 w-20">
        <Image
          src={value}
          alt="Uploaded image"
          fill
          sizes="(max-width: 768px) 100vw, 20vw"
          className="rounded-full object-cover"
        />
        <button
          type="button"
          onClick={() => {
            onChange("");
            setFileType("");
          }}
        >
          <X className="absolute top-0 right-0 h-4 w-4 cursor-pointer hover:bg-rose-600 transition-colors rounded-full bg-rose-500 text-white shadow-md" />
        </button>
      </div>
    );
  }

  if (value && isPdf) {
    return (
      <div className="relative flex items-center p-2 mt-2 rounded-md bg-background/10">
        <FileIcon className="size-10 fill-indigo-200 stroke-indigo-400" />
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 text-sm text-indigo-500 dark:text-indigo-400 hover:underline"
        >
          {value.split("/").pop()}
        </a>
        <button
          type="button"
          onClick={() => {
            onChange("");
            setFileType("");
          }}
        >
          <X className="absolute -top-2 -right-2 size-4 cursor-pointer hover:bg-rose-600 transition-colors rounded-full bg-rose-500 text-white shadow-md" />
        </button>
      </div>
    );
  }

  return (
    <UploadDropzone<OurFileRouter, typeof endpoint>
      endpoint={endpoint}
      onClientUploadComplete={(res) => {
        const file = res?.[0];
        if (file) {
          onChange(file.ufsUrl);
          setFileType(file.type || "");
        }
      }}
      onUploadError={(error: Error) => {
        console.error("Upload error:", error);
      }}
    />
  );
}
