"use client";

import { useEffect } from "react";
import { PlusIcon } from "lucide-react";
import { usePhotoStore } from "../ZustandStore/store";
//@ts-ignore
export default function PhotoUploader({ userId, initialPhotos }) {
  const { photos, setPhotos, addPreviewPhoto, updatePhotoUrl } =
    usePhotoStore();

  // ✅ hydrate ONLY once
  useEffect(() => {
    if (photos.length === 0 && initialPhotos?.length) {
      setPhotos(initialPhotos);
    }
  }, [initialPhotos, photos.length, setPhotos]);

  const handleUpload = async (e:any) => {
    const file = e.target.files[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    addPreviewPhoto(previewUrl);

    const form = new FormData();
    form.append("file", file);
    form.append("userId", userId);

    const res = await fetch("/api/upload-photo", {
      method: "POST",
      body: form,
    });

    const result = await res.json();

    updatePhotoUrl(previewUrl, result.photo.url);
  };

  return (
    <div className="grid sm:grid-cols-3 grid-cols-1 gap-3 p-4">
      {photos.map((p, i) => (
        <div key={i} className="aspect-square rounded-xl overflow-hidden">
          <img
            src={p.url ?? p.preview}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {photos.length < 6 && (
        <label className="aspect-square border rounded-xl flex items-center justify-center cursor-pointer">
          <PlusIcon />
          <input type="file" hidden onChange={handleUpload} />
        </label>
      )}
    </div>
  );
}
