import { asset } from "@/lib/asset";

type Props = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string;
  alt: string;
  priority?: boolean;
};

/** Plain <img> for pre-optimised WebP assets: lazy by default, async decode, base-path aware. */
export function Img({ src, alt, priority, className, ...rest }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(src)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={className}
      {...rest}
    />
  );
}
