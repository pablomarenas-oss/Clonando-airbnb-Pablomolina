import type { Photo } from "@/types/listing";

interface PhotoPlaceholderProps {
  photo: Photo;
  className?: string;
}

export const PhotoPlaceholder = ({ photo, className = "" }: PhotoPlaceholderProps) => (
  <div className={`flex w-full items-center justify-center text-6xl ${photo.bg} ${className}`}>
    {photo.emoji}
  </div>
);
