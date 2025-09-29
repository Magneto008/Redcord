"use client";

import type { OurFileRouter } from "@/app/api/uploadthing/core";
import { UploadDropzone } from "@uploadthing/react";

import { X } from "lucide-react";
import Image from "next/image";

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
  const fileType = value?.split(".").pop();
  if (value && fileType !== "pdf") {
    return (
      <div className="relative h-20 w-20">
        <Image fill src={value} alt="Uploaded file" className="rounded-full" />
        <button type="button" onClick={() => onChange("")}>
          <X className="absolute top-0 right-0 h-4 w-4 cursor-pointer hover:bg-rose-600 transition-colors rounded-full bg-rose-500 text-white shadow-md" />
        </button>
      </div>
    );
  }

  return (
    <UploadDropzone<OurFileRouter, typeof endpoint>
      endpoint={endpoint}
      onClientUploadComplete={(res) => {
        onChange(res?.[0]?.ufsUrl);
      }}
      onUploadError={(error: Error) => {
        console.error("ERROR: ", error);
      }}
    />
  );
}
