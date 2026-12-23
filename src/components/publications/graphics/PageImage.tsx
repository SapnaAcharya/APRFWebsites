import Image from "next/image";

/*
 * An image the admin chose for a place inside a publications page (Admin →
 * Publications → Page banners). Pages pass null when nothing was chosen and
 * keep their built-in drawing instead.
 */

export type PageImage = { src: string; alt: string; width: number | null; height: number | null };

export default function PagePhoto({ image, className, sizes }: { image: PageImage; className: string; sizes: string }) {
  return (
    <Image
      className={className}
      src={image.src}
      alt={image.alt}
      width={image.width ?? 1200}
      height={image.height ?? 750}
      sizes={sizes}
    />
  );
}
