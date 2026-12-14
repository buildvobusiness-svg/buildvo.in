import Image from 'next/image';
import { visualAssets, serviceScenes, industryScenes, articleScenes, conceptScenes, groupScenes, type VisualScene } from '@/data/visual-assets';

const originals = {
  workspace: { file: 'buildvo-software-workspace', alt: 'Illustrative software workspace with CRM dashboards on a monitor, laptop, and phone.' },
  design: { file: 'buildvo-product-design', alt: 'Illustrative product-design desk with app wireframes, flow sketches, and a website on a laptop.' },
  automation: { file: 'buildvo-connected-tools', alt: 'Illustration of connected email, database, AI assistance, and human approval tools in copper, cream, and sage.' },
};
export type StudioScene = keyof typeof originals | VisualScene;
function contentScene(map: Record<string, VisualScene>, slug: string): VisualScene {
  if (!map[slug]) throw new Error(`Missing dedicated visual for ${slug}`);
  return map[slug];
}
export const serviceScene = (slug: string) => contentScene(serviceScenes, slug);
export const industryScene = (slug: string) => contentScene(industryScenes, slug);
export const articleScene = (slug: string) => contentScene(articleScenes, slug);
export const conceptScene = (slug: string) => contentScene(conceptScenes, slug);
export const groupScene = (group: string) => contentScene(groupScenes, group);
export function studioAsset(scene: StudioScene) {
  const dedicated = scene in visualAssets;
  const asset = dedicated ? visualAssets[scene as VisualScene] : originals[scene as keyof typeof originals];
  return { ...asset, base: `/images/${dedicated ? 'visual-library/' : ''}${asset.file}`, widths: dedicated ? [480, 960, 1536] : [720, 1536] };
}
export function StudioImage({ scene, className = '', caption, priority = false, sizes = '(max-width: 767px) 100vw, 50vw' }: {
  scene: StudioScene; className?: string; caption?: string; priority?: boolean; sizes?: string;
}) {
  const { base, alt, widths } = studioAsset(scene);
  return <figure className={`studio-image ${className}`} data-scene={scene}><picture>
    <source srcSet={widths.map(width => `${base}-${width}.webp ${width}w`).join(', ')} sizes={sizes} />
    <Image src={`${base}-1536.webp`} alt={alt} width={1536} height={1024} unoptimized loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
  </picture>{caption && <figcaption>{caption}</figcaption>}</figure>;
}
