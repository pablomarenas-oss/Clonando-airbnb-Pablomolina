"use client";

import { useState } from "react";
import { PhotoPlaceholder } from "@/components/shared/PhotoPlaceholder";
import type { Photo } from "@/types/listing";

const buttonClass = "rounded-full border border-gray-300 px-4 py-1 text-sm font-medium";

export const PhotoGallery = ({ photos }: { photos: Photo[] }) => {
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex((current) => (current + step + photos.length) % photos.length);

  return (
    <section>
      <PhotoPlaceholder photo={photos[index]} className="aspect-video rounded-xl md:max-h-96" />
      <div className="mt-2 flex items-center justify-between">
        <button type="button" onClick={() => move(-1)} className={buttonClass}>
          Anterior
        </button>
        <span className="text-sm text-gray-500">
          {index + 1} / {photos.length}
        </span>
        <button type="button" onClick={() => move(1)} className={buttonClass}>
          Siguiente
        </button>
      </div>
    </section>
  );
};
