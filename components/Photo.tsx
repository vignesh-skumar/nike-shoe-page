import Image from "next/image";

interface PhotoProps {
  alt: string;
  src?: string;
  priority?: boolean;
  className?: string;
  testId?: string;
}

/**
 * A photo box. It always has the placeholder color and its own size, so
 * nothing moves when the image arrives. No photos have been supplied yet, so
 * without `src` it is an empty placeholder-colored box.
 */
export default function Photo({ alt, src, priority = false, className = "aspect-square", testId }: PhotoProps) {
  return (
    <div
      className={`relative bg-ph ${className}`}
      data-testid={testId}
      role={src ? undefined : "img"}
      aria-label={src ? undefined : alt}
    >
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 430px) 100vw, 430px"
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-contain"
        />
      )}
    </div>
  );
}
