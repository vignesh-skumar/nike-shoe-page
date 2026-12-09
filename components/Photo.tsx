import Image from "next/image";

interface PhotoProps {
  label: string;
  alt: string;
  src?: string;
  priority?: boolean;
}

/**
 * A square (1:1) photo box. It always has the placeholder color and its own
 * size, so nothing moves when the image arrives. No photos have been supplied
 * yet, so without `src` it shows a labelled placeholder.
 */
export default function Photo({ label, alt, src, priority = false }: PhotoProps) {
  return (
    <div className="photo">
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 430px) 100vw, 430px"
          priority={priority}
          loading={priority ? undefined : "lazy"}
          style={{ objectFit: "contain" }}
        />
      ) : (
        <span className="photo-label">{label}</span>
      )}
    </div>
  );
}
