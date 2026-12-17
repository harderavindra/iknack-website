import Image from "next/image";
import { isUploadedMedia } from "@/lib/media-url";
import HeroVideo from "@/components/services/HeroVideo";
import type { PageHeroMedia } from "@/lib/data/page-heroes";

// Full-width hero shared by /about, /services and /our-work, so they are all the same size.
export default function PageHero({ media, loop = true }: { media: PageHeroMedia; loop?: boolean }) {
  return (
    <section className="relative h-[50svh] md:h-[85svh] md:min-h-[560px] w-full overflow-hidden bg-background">
      {media.type === "video" ? (
        <HeroVideo src={media.src} poster={media.poster} loop={loop} />
      ) : (
        <Image
          src={media.src}
          alt=""
          fill
          priority
          sizes="100vw"
          unoptimized={isUploadedMedia(media.src)}
          className="object-cover"
        />
      )}
    </section>
  );
}
