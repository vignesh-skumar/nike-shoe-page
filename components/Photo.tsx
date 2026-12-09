import Image from "next/image";

interface PhotoProps {
  alt: string;
  src?: string;
  priority?: boolean;
}

/**
 * A square (1:1) photo box. It always has the placeholder color and its own
 * size, so nothing moves when the image arrives. No photos have been supplied
 * yet, so without `src` it is an empty placeholder-colored box.
 */
export default function Photo({ alt, src, priority = false }: PhotoProps) {
  return (
    <div className="photo" role={src ? undefined : "img"} aria-label={src ? undefined : alt}>
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 430px) 100vw, 430px"
          priority={priority}
          loading={priority ? undefined : "lazy"}
          style={{ objectFit: "contain" }}
        />
      )}
    </div>
  );
}
