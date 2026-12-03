import { useEffect, useState } from "react";
import type { GuideChapter } from "@/types/guide";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { TiltCard } from "@/components/motion/tilt-card";

import {
  FolderTree,
  ZoomIn,
  X,
  Info,
  AlertTriangle,
  Calculator,
} from "lucide-react";

interface TopicViewProps {
  chapter: GuideChapter;
  onActiveTopicChange: (topicId: string) => void;
}

export function TopicView({ chapter, onActiveTopicChange }: TopicViewProps) {
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  // Automatically highlight the active sub-topic while scrolling (including at the bottom)
  useEffect(() => {
    if (chapter.topics.length === 0) return;

    const handleScroll = () => {
      // 1. If scrolled to the very bottom of the page, select the last sub-topic
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (reachedBottom) {
        const lastTopic = chapter.topics[chapter.topics.length - 1];
        if (lastTopic) onActiveTopicChange(lastTopic.id);
        return;
      }

      // 2. Otherwise, pick the last section whose heading has passed 180px from the top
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
      {/* Chapter Banner */}
      <ScrollReveal y={12} blur={6} duration={0.45}>
        <div className="mb-10 border-b border-slate-200 pb-6">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1e3a6d]">
            Chapter {chapter.chapterNumber}
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {chapter.title}
          </h1>
        </div>
      </ScrollReveal>

      {/* All Sub-Topics in this Chapter */}
      {chapter.topics.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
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
              {/* Sub-Topic Heading & Menu Path */}
              <ScrollReveal y={16} blur={8}>
                <div className="border-l-4 border-[#1e3a6d] pl-4">
                  <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    {topic.title}
                  </h2>
                  {topic.menuPath && (
                    <div className="mt-2 inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-700">
                      <FolderTree className="h-3.5 w-3.5 text-[#1e3a6d]" />
                      <span>{topic.menuPath}</span>
                    </div>
                  )}
                </div>
              </ScrollReveal>

              {/* Steps inside this Sub-Topic */}
              {topic.steps.length === 0 ? (
                <ScrollReveal y={16} blur={6}>
                  <div className="rounded-xl border border-dashed border-slate-200 bg-white p-6 text-sm text-slate-400">
                    Steps and screenshots for <strong>{topic.title}</strong>{" "}
                    will be added here.
                  </div>
                </ScrollReveal>
              ) : (
                <div className="space-y-6">
                  {topic.steps.map((step, stepIndex) => {
                    const stepImages =
                      step.images ?? (step.image ? [step.image] : []);

                    return (
                      <ScrollReveal
                        key={stepIndex}
                        y={20}
                        blur={8}
                        delay={Math.min(stepIndex * 0.05, 0.2)}
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
                      >
                        <div className="flex items-start gap-3.5">
                          {step.stepNumber && (
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1e3a6d] text-xs font-bold text-white">
                              {step.stepNumber}
                            </span>
                          )}

                          <div className="min-w-0 flex-1 space-y-3">
                            <p className="text-base leading-relaxed font-medium text-slate-800">
                              {step.instruction}
                            </p>

                            {step.subNotes && step.subNotes.length > 0 && (
                              <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600">
                                {step.subNotes.map((note, i) => (
                                  <li key={i}>{note}</li>
                                ))}
                              </ul>
                            )}

                            {step.callout && (
                              <div
                                className={`flex items-start gap-3 rounded-lg border p-3.5 text-sm ${
                                  step.callout.type === "warning"
                                    ? "border-amber-200 bg-amber-50 text-amber-900"
                                    : step.callout.type === "formula"
                                      ? "border-purple-200 bg-purple-50 font-mono text-purple-900"
                                      : "border-blue-200 bg-blue-50 text-blue-900"
                                }`}
                              >
                                {step.callout.type === "warning" ? (
                                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                                ) : step.callout.type === "formula" ? (
                                  <Calculator className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
                                ) : (
                                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                                )}
                                <div>
                                  {step.callout.title && (
                                    <p className="font-semibold">
                                      {step.callout.title}
                                    </p>
                                  )}
                                  <p className="mt-0.5">
                                    {step.callout.content}
                                  </p>
                                </div>
                              </div>
                            )}

                            {stepImages.length > 0 && (
                              <div
                                className={`mt-4 grid gap-4 ${
                                  stepImages.length > 1
                                    ? "grid-cols-1 sm:grid-cols-2"
                                    : "grid-cols-1"
                                }`}
                              >
                                {stepImages.map((img, imgIdx) => (
                                  <TiltCard
                                    key={imgIdx}
                                    glare={false}
                                    max={6}
                                    className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50 shadow-xs"
                                  >
                                    <figure>
                                      <div
                                        onClick={() => setZoomedImage(img)}
                                        className="group relative cursor-zoom-in"
                                      >
                                        <img
                                          src={img.src}
                                          alt={img.alt}
                                          className="mx-auto max-h-[420px] w-auto object-contain p-2"
                                        />
                                        <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-md bg-slate-900/75 px-2.5 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                                          <ZoomIn className="h-3.5 w-3.5" />
                                          Click to enlarge
                                        </span>
                                      </div>
                                      {img.caption && (
                                        <figcaption className="border-t border-slate-200 bg-white px-4 py-2 text-center text-xs text-slate-500">
                                          {img.caption}
                                        </figcaption>
                                      )}
                                    </figure>
                                  </TiltCard>
                                ))}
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
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={zoomedImage.src}
            alt={zoomedImage.alt}
            className="max-h-[90vh] max-w-[95vw] rounded-lg bg-white p-2 shadow-2xl"
          />
        </div>
      )}
    </article>
  );
}
