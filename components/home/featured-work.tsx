"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { FeaturedProjectCard } from "@/components/home/featured-project-card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { getFeaturedProjects } from "@/lib/projects";

const pad = (n: number) => String(n).padStart(2, "0");

function ArrowIcon({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={direction === "prev" ? "rotate-180" : undefined}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function FeaturedWork() {
  const featured = getFeaturedProjects();
  const hasMany = featured.length > 1;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [viewportHeight, setViewportHeight] = useState<number>();

  // Cards differ in height, so the viewport follows the active one instead of the tallest.
  useEffect(() => {
    const slide = slideRefs.current[selectedIndex];
    if (!slide || !hasMany) return;
    const observer = new ResizeObserver(() => setViewportHeight(slide.offsetHeight));
    observer.observe(slide);
    return () => observer.disconnect();
  }, [selectedIndex, hasMany]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollNext();
    }
  };

  const buttonClass =
    "flex size-12 items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors duration-150 ease-out hover:border-lilac/60 hover:text-lilac focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lilac active:translate-y-px";

  return (
    <Section id="work" background="dark" className="!pb-24 md:!pb-32">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <Reveal>
          <Tag>Real Work, Real Results</Tag>
          <h2 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">
            Projects that speak for themselves.
          </h2>
        </Reveal>
        {hasMany && (
          <Reveal delay={0.1}>
            <div className="flex items-center gap-5">
              <p
                className="font-terminal text-[13px] tracking-[0.08em] text-white/50 tabular-nums"
                aria-live="polite"
              >
                <span className="text-white">{pad(selectedIndex + 1)}</span>
                <span aria-hidden="true"> / </span>
                <span className="sr-only"> of </span>
                {pad(featured.length)}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={scrollPrev}
                  className={buttonClass}
                  aria-label="Previous project"
                  aria-controls="featured-work-track"
                >
                  <ArrowIcon direction="prev" />
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  className={buttonClass}
                  aria-label="Next project"
                  aria-controls="featured-work-track"
                >
                  <ArrowIcon direction="next" />
                </button>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      <div
        className="mt-16 md:mt-20"
        role={hasMany ? "region" : undefined}
        aria-roledescription={hasMany ? "carousel" : undefined}
        aria-label={hasMany ? "Featured projects" : undefined}
        onKeyDown={hasMany ? onKeyDown : undefined}
      >
        <div
          className="overflow-hidden transition-[height] duration-500 ease-out motion-reduce:transition-none"
          ref={emblaRef}
          style={{ height: viewportHeight }}
          data-lenis-prevent-touch=""
        >
          <div id="featured-work-track" className="-ml-6 flex items-start touch-pan-y md:-ml-10">
            {featured.map((project, i) => (
              <div
                key={project.slug}
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                className="min-w-0 shrink-0 grow-0 basis-full pl-6 md:pl-10"
                role={hasMany ? "group" : undefined}
                aria-roledescription={hasMany ? "slide" : undefined}
                aria-label={hasMany ? `${i + 1} of ${featured.length}: ${project.client}` : undefined}
                inert={hasMany && i !== selectedIndex}
              >
                <FeaturedProjectCard project={project} index={i} />
              </div>
            ))}
          </div>
        </div>

        {hasMany && (
          <div className="mt-8 grid gap-4" style={{ gridTemplateColumns: `repeat(${featured.length}, minmax(0, 1fr))` }}>
            {featured.map((project, i) => {
              const active = i === selectedIndex;
              return (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(i)}
                  aria-current={active}
                  aria-label={`Show project ${i + 1}: ${project.client}`}
                  className="group flex min-w-0 flex-col gap-3 pt-1 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lilac"
                >
                  <span className="relative block h-0.5 w-full overflow-hidden bg-white/10">
                    <span
                      className={`absolute inset-y-0 left-0 bg-lilac transition-[width] duration-500 ease-out ${
                        active ? "w-full" : "w-0 group-hover:w-1/4"
                      }`}
                    />
                  </span>
                  <span
                    className={`truncate font-terminal text-[11px] uppercase tracking-[0.08em] transition-colors duration-150 ${
                      active ? "text-white" : "text-white/40 group-hover:text-white/70"
                    }`}
                  >
                    {pad(i + 1)} · {project.client}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </Section>
  );
}
