"use client";

import { useState } from "react";
import { CldUploadButton, CldImage, CldVideoPlayer } from "next-cloudinary";
import { ArrowLongDownIcon } from "@heroicons/react/16/solid";

const cloudPresetName = process.env.NEXT_PUBLIC_CLOUDINARY_PRESET_NAME;

export const Upload = () => {
  const [info, setInfo] = useState();
  const [error, setError] = useState();

  function handleSuccess(result, widget) {
    setInfo(result?.info);
    setError(null);
    widget.close({
      quiet: true,
    });
  }

  function handleError(error, _widget) {
    setInfo(null);
    setError(error);
  }

  return (
    <div className="flex flex-col items-center justify-center gap-5 rounded-lg border border-slate-200 p-6 shadow-sm">
      <CldUploadButton
        options={{ multiple: true }}
        uploadPreset={cloudPresetName}
        className="me-2 inline-flex items-center rounded-lg bg-indigo-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-300"
        onError={handleError}
        onSuccess={handleSuccess}
      >
        <ArrowLongDownIcon className="mr-2 size-8" />
        Upload
      </CldUploadButton>

      {error && <p className="mt-2 text-xs text-red-600">{error.statusText}</p>}

      {info && (
        <div className="max-w-[100px]">
          {info.resource_type === "image" && (
            <CldImage
              width={info.width}
              height={info.height}
              src={info.public_id}
              alt="Uploaded image"
            />
          )}
          {info.resource_type === "video" && (
            <CldVideoPlayer
              width={info.width}
              height={info.height}
              src={info.public_id}
            />
          )}
          <p className="text-center">
            Media URL
            <br />
            <a
              href={info.secure_url}
              className="text-sm text-blue-800 hover:underline"
              target="_blank"
            >
              {info.secure_url}
            </a>
          </p>
        </div>
      )}
    </div>
  );
};
