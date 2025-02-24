"use client";

import { useState } from "react";
import { CldUploadButton, CldImage, CldVideoPlayer } from "next-cloudinary";
import { ArrowLongDownIcon } from "@heroicons/react/16/solid";
import { PhotoIcon } from "@heroicons/react/24/outline";

const cloudPresetName = process.env.NEXT_PUBLIC_CLOUDINARY_PRESET_NAME;

export const Upload = ({ setId }) => {
  const [info, setInfo] = useState();
  const [error, setError] = useState();

  function handleSuccess(result, widget) {
    setInfo(result?.info);
    setId(result?.info.public_id);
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
    <div className="flex items-center  rounded-lg ">
      <CldUploadButton
        options={{ multiple: true }}
        uploadPreset={cloudPresetName}
        className="px-3 py-1  inline-flex gap-2 items-center rounded-lg  text-center text-sm font-medium bg-white/10 text-white  hover:text-white/50"
        onError={handleError}
        onSuccess={handleSuccess}
      >
        <div>Upload</div>
        <PhotoIcon className=" size-5 " />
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
          {/* <p className="text-center">
            Media URL
            <br />
            <a
              href={info.secure_url}
              className="text-sm text-blue-800 hover:underline"
              target="_blank"
            >
              {info.secure_url}
            </a>
          </p> */}
        </div>
      )}
    </div>
  );
};
