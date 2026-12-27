import { getImage } from 'astro:assets';
/** Sizes a photo for the React islands, which cannot use Astro's <Image>. */
export async function sized(src: ImageMetadata, widths: number[], ratio?: number) {
  const max = Math.max(...widths);
  const r = await getImage({ src, widths, width: max, height: Math.round(max / (ratio ?? src.width / src.height)), fit: ratio ? 'cover' : undefined, format: 'webp' });
  return { src: r.src, srcSet: r.srcSet.attribute, width: max, height: Math.round(max / (ratio ?? src.width / src.height)) };
}
