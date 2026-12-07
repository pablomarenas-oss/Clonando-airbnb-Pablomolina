"use client";

import Link from "next/link";
import { useState } from "react";
import { HeartIcon } from "@/components/shared/HeartIcon";
import { PhotoPlaceholder } from "@/components/shared/PhotoPlaceholder";
import type { Photo } from "@/types/listing";

const circleClass = "flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-lg shadow";

export const PhotoGallery = ({ photos }: { photos: Photo[] }) => {
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex((current) => (current + step + photos.length) % photos.length);

  return (
    <section className="relative -mx-4 md:mx-0">
      <PhotoPlaceholder photo={photos[index]} className="aspect-4/3 md:aspect-video md:max-h-96 md:rounded-xl" />
      <Link href="/catalog" aria-label="Volver al catálogo" className={`${circleClass} absolute left-4 top-4`}>
        ←
      </Link>
      <div className="absolute right-4 top-4 flex gap-3">
        <button type="button" aria-label="Compartir" className={circleClass}>
          ⇪
        </button>
        <button type="button" aria-label="Guardar" className={circleClass}>
          <HeartIcon className="h-4 w-4 fill-none stroke-black stroke-[3]" />
        </button>
      </div>
      <button type="button" aria-label="Foto anterior" onClick={() => move(-1)} className={`${circleClass} absolute left-4 top-1/2 -translate-y-1/2`}>
        ‹
      </button>
      <button type="button" aria-label="Foto siguiente" onClick={() => move(1)} className={`${circleClass} absolute right-4 top-1/2 -translate-y-1/2`}>
        ›
      </button>
      <span className="absolute bottom-10 right-4 rounded-md bg-black/60 px-2 py-0.5 text-xs font-medium text-white md:bottom-4">
        {index + 1} / {photos.length}
      </span>
    </section>
  );
};
