import { useEffect, useState } from "react";
import type { GuideChapter } from "@/types/guide";
import { FolderTree, ZoomIn, X } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ChromaticTextReveal } from "@/components/motion/chromatic-reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { BouncyAccordion } from "@/components/motion/bouncy-accordion";

interface TopicViewProps {
  /** Active chapter data containing its title, number, and list of sub-topics */
  chapter: GuideChapter;
  /** Callback fired as the user scrolls so the sidebar highlights the active sub-topic */
  onActiveTopicChange: (topicId: string) => void;
}

/**
 * Parses single-asterisk syntax (e.g., "*admin*") inside sub-notes
 * and renders those segments as bold Charcoal Ink text.
 */
function formatBoldText(text: string) {
  const parts = text.split(/(\*[^*]+\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <strong key={index} className="font-semibold text-foreground">
          {part.slice(1, -1)}
        </strong>
      );
    }
    return part;
  });
}

/**
 * Main documentation reader view.
 * Renders the chapter header, sequential sub-topic sections, step cards,
 * interactive screenshot cards, and a fullscreen image lightbox.
 */
export function TopicView({ chapter, onActiveTopicChange }: TopicViewProps) {
  // Tracks the currently enlarged screenshot for the fullscreen lightbox modal
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  // Scroll-spy: automatically updates the active sub-topic in the sidebar while scrolling
  useEffect(() => {
    if (chapter.topics.length === 0) return;

    const handleScroll = () => {
      // 1. Force-select the last sub-topic when the user reaches the bottom of the page
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (reachedBottom) {
        const lastTopic = chapter.topics[chapter.topics.length - 1];
        if (lastTopic) onActiveTopicChange(lastTopic.id);
        return;
      }

      // 2. Otherwise, pick the last sub-topic heading that has scrolled past 180px from top
      let currentId = chapter.topics[0].id;
      for (const topic of chapter.topics) {
        const el = document.getElementById(topic.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            currentId = topic.id;
          }
        }
      }
      onActiveTopicChange(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [chapter, onActiveTopicChange]);

  return (
    <article className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12">
      {/* Chapter Header Banner */}
      <ScrollReveal y={12} blur={6} duration={0.45}>
        <div className="mb-10 border-b border-border pb-6">
          <span className="inline-block rounded-full bg-card px-3 py-1 text-xs font-semibold text-primary">
            Chapter {chapter.chapterNumber}
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            <ChromaticTextReveal text={chapter.title} duration={1.1} />
          </h1>
        </div>
      </ScrollReveal>

      {/* Sub-Topics List (or empty-chapter placeholder) */}
      {chapter.topics.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border-strong bg-card p-10 text-center text-sm text-muted-foreground">
          Content and updated screenshots for <strong>{chapter.title}</strong>{" "}
          are coming soon.
        </div>
      ) : (
        <div className="space-y-16">
          {chapter.topics.map((topic) => (
            <section
              key={topic.id}
              id={topic.id}
              className="scroll-mt-24 space-y-6"
            >
              {/* Sub-Topic Heading & Software Navigation Breadcrumb */}
              <ScrollReveal y={16} blur={8}>
                <div className="border-l-4 border-primary pl-4">
                  <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                    <ChromaticTextReveal text={topic.title} duration={1.0} />
                  </h2>
                  {topic.menuPath && (
                    <div className="mt-2 inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1 font-mono text-xs text-foreground">
                      <FolderTree className="h-3.5 w-3.5 text-primary" />
                      <span>{topic.menuPath}</span>
                    </div>
                  )}
                </div>
              </ScrollReveal>

              {/* Step Cards inside this Sub-Topic */}
              {topic.steps.length === 0 ? (
                <ScrollReveal y={16} blur={6}>
                  <div className="rounded-xl border border-dashed border-border bg-card p-6 text-sm text-slate-400">
                    Steps and screenshots for <strong>{topic.title}</strong>{" "}
                    will be added here.
                  </div>
                </ScrollReveal>
              ) : (
                <div className="space-y-6">
                  {topic.steps.map((step, stepIndex) => {
                    // Normalize single `image` or multiple `images` into a single array
                    const stepImages =
                      step.images ?? (step.image ? [step.image] : []);

                    return (
                      <ScrollReveal
                        key={stepIndex}
                        y={20}
                        blur={8}
                        delay={Math.min(stepIndex * 0.05, 0.2)}
                        className="rounded-xl border border-border bg-card p-5 shadow-none sm:p-6"
                      >
                        <div className="flex items-start gap-3.5">
                          {/* Step Number Badge */}
                          {step.stepNumber && (
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                              {step.stepNumber}
                            </span>
                          )}

                          {/* Step Body Content */}
                          <div className="min-w-0 flex-1 space-y-3">
                            {/* Primary Step Instruction */}
                            <TextReveal
                              text={step.instruction}
                              stagger={0.035}
                              delay={0.08}
                              className="text-lg leading-relaxed font-bold text-primary"
                            />

                            {/* Optional Sub-Notes (supports *bold* formatting, no bullet dots) */}
                            {step.subNotes && step.subNotes.length > 0 && (
                              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                                {step.subNotes.map((note, i) => (
                                  <li key={i}>{formatBoldText(note)}</li>
                                ))}
                              </ul>
                            )}

                            {/* Optional Callout Box with Rockbell Orange Accent Bar */}
                            {step.callout && (
                              <div className="mt-4 rounded-xl border border-border border-l-4 border-l-primary bg-background px-5 py-4 text-sm">
                                <p className="mb-1 font-semibold text-foreground">
                                  {step.callout.content}
                                </p>
                              </div>
                            )}

                            {/* Sequential Top-to-Down Screenshot Cards */}
                            {stepImages.length > 0 && (
                              <div className="mt-4 flex flex-col items-center gap-4">
                                {stepImages.map((img, imgIdx) => (
                                  <TiltCard
                                    key={imgIdx}
                                    max={6}
                                    className="w-fit max-w-full overflow-hidden rounded-lg border border-border bg-background hover:border-primary hover:ring-3 hover:ring-primary/20"
                                  >
                                    <figure>
                                      {/* Clickable Image Area (triggers fullscreen zoom) */}
                                      <div
                                        onClick={() => setZoomedImage(img)}
                                        className="group relative cursor-zoom-in"
                                      >
                                        <img
                                          src={img.src}
                                          alt={img.alt}
                                          className="block max-h-[420px] w-auto max-w-full object-contain"
                                        />
                                        <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-md bg-slate-900/75 px-2.5 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                                          <ZoomIn className="h-3.5 w-3.5" />
                                          Click to enlarge
                                        </span>
                                      </div>

                                      {/* Optional Image Caption Footer */}
                                      {img.caption && (
                                        <figcaption className="border-t border-border bg-card px-4 py-2 text-center text-xs text-muted-foreground">
                                          {img.caption}
                                        </figcaption>
                                      )}
                                    </figure>
                                  </TiltCard>
                                ))}
                              </div>
                            )}

                            {/* Collapsible Field & Column Reference */}
                            {step.fieldHints && step.fieldHints.length > 0 && (
                              <div className="mx-auto mt-4 w-full max-w-2xl">
                                <div className="field-hint-glow">
                                  <BouncyAccordion
                                    classNames={{
                                      item: "bg-background shadow-2xs",
                                      trigger:
                                        "min-h-[44px] cursor-pointer px-3",
                                      title:
                                        "text-sm font-semibold text-foreground",
                                      chevron: "text-primary",
                                    }}
                                    items={[
                                      {
                                        id: `${topic.id}-step-${step.stepNumber}-fields`,
                                        title: `Field & Column Reference (${step.fieldHints.length})`,
                                        description: (
                                          <dl className="divide-y divide-border/70 border-t border-border/70 pt-3 text-sm">
                                            {step.fieldHints.map(
                                              (hint, idx) => (
                                                <div
                                                  key={idx}
                                                  className="grid grid-cols-1 gap-1 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[190px_1fr] sm:gap-4"
                                                >
                                                  <dt className="font-semibold text-foreground">
                                                    {hint.field}
                                                  </dt>
                                                  <dd className="leading-relaxed text-muted-foreground">
                                                    {hint.description}
                                                  </dd>
                                                </div>
                                              ),
                                            )}
                                          </dl>
                                        ),
                                      },
                                    ]}
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </ScrollReveal>
                    );
                  })}
                </div>
              )}
            </section>
          ))}
        </div>
      )}

      {/* Fullscreen Image Lightbox Modal */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <button
            type="button"
            onClick={() => setZoomedImage(null)}
            className="absolute top-4 right-4 rounded-full bg-card/10 p-2 text-white hover:bg-card/20"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={zoomedImage.src}
            alt={zoomedImage.alt}
            className="max-h-[90vh] max-w-[95vw] rounded-lg bg-card p-2 shadow-2xl"
          />
        </div>
      )}
    </article>
  );
}
