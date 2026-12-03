import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { GuideChapter } from "@/types/guide";

interface ChapterNavPickerProps {
  chapters: GuideChapter[];
  activeChapterId: string;
  onSelectChapter: (chapter: GuideChapter) => void;
}

export function ChapterNavPicker({
  chapters,
  activeChapterId,
  onSelectChapter,
}: ChapterNavPickerProps) {
  const containerRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = chapters.length;

  // Render 3 copies so chapters wrap endlessly on both ends
  const loopedChapters = [...chapters, ...chapters, ...chapters];

  const activeChapterIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId),
  );

  const [visualIndex, setVisualIndex] = useState<number>(
    count + activeChapterIdx,
  );
  const [instantSwap, setInstantSwap] = useState(false);

  // Helper to get the exact scrollLeft needed to center an item
  const getCenteredScrollLeft = (index: number) => {
    const container = containerRef.current;
    const el = itemRefs.current[index];
    if (!container || !el) return 0;
    return el.offsetLeft - container.clientWidth / 2 + el.clientWidth / 2;
  };

  // Initial centering on mount without animation
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.scrollTo({
        left: getCenteredScrollLeft(count + activeChapterIdx),
        behavior: "instant",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync if activeChapterId changes externally (e.g. picking a topic from Search)
  useEffect(() => {
    const currentChapter = loopedChapters[visualIndex];
    if (currentChapter?.id !== activeChapterId) {
      const targetIdx = count + activeChapterIdx;
      setInstantSwap(false);
      setVisualIndex(targetIdx);
      containerRef.current?.scrollTo({
        left: getCenteredScrollLeft(targetIdx),
        behavior: "smooth",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChapterId]);

  // Silently recenter to the middle copy after wrapping past 1 or 6
  useEffect(() => {
    if (visualIndex >= count && visualIndex < count * 2) return;

    const middleIndex = count + (visualIndex % count);
    const timer = window.setTimeout(() => {
      // Disable bracket spring for 1 frame so it teleports in sync with scrollLeft
      setInstantSwap(true);
      containerRef.current?.scrollTo({
        left: getCenteredScrollLeft(middleIndex),
        behavior: "instant",
      });
      setVisualIndex(middleIndex);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setInstantSwap(false);
        });
      });
    }, 360);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visualIndex, count]);

  const handleSelect = (chapter: GuideChapter, idx: number) => {
    setInstantSwap(false);
    setVisualIndex(idx);
    containerRef.current?.scrollTo({
      left: getCenteredScrollLeft(idx),
      behavior: "smooth",
    });
    onSelectChapter(chapter);
  };

  return (
    <nav
      ref={containerRef}
      aria-label="Guide Chapters"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
      className="no-scrollbar relative flex h-10 items-center gap-1 overflow-x-auto"
    >
      {loopedChapters.map((chapter, idx) => {
        const isVisualActive = idx === visualIndex;

        return (
          <button
            key={`${chapter.id}-${idx}`}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => handleSelect(chapter, idx)}
            className={`relative flex h-9 shrink-0 cursor-pointer items-center px-3 text-sm whitespace-nowrap transition-colors ${
              isVisualActive
                ? "font-semibold text-[#1e3a6d]"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            {isVisualActive && (
              <motion.span
                layoutId="straight-arc-bracket"
                transition={
                  instantSwap
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 32 }
                }
                className="pointer-events-none absolute inset-0 flex items-center justify-between text-base font-bold text-[#1e3a6d]"
              >
                <span>[</span>
                <span>]</span>
              </motion.span>
            )}

            <span className="px-1">
              {chapter.chapterNumber}. {chapter.title}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
