import { useEffect, useRef, useState } from "react";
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
  const isClickScrollingRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);
  const count = chapters.length;

  // 3 copies act as a seamless buffer; onScroll wraps infinitely across them
  const loopedChapters = [...chapters, ...chapters, ...chapters];

  const activeChapterIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId),
  );

  const [visualIndex, setVisualIndex] = useState<number>(
    count + activeChapterIdx,
  );
  const [prevChapterId, setPrevChapterId] = useState<string>(activeChapterId);

  // Sync visualIndex during render when activeChapterId changes externally (e.g. from Search)
  if (activeChapterId !== prevChapterId) {
    setPrevChapterId(activeChapterId);
    if (loopedChapters[visualIndex]?.id !== activeChapterId) {
      setVisualIndex(count + activeChapterIdx);
    }
  }

  const getCenteredScrollLeft = (index: number) => {
    const container = containerRef.current;
    const el = itemRefs.current[index];
    if (!container || !el) return 0;
    return el.offsetLeft - container.clientWidth / 2 + el.clientWidth / 2;
  };

  // Center active chapter on initial mount
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.scrollTo({
        left: getCenteredScrollLeft(count + activeChapterIdx),
        behavior: "instant",
      });
    }
    return () => {
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll smoothly when activeChapterId changes externally (e.g. from Search)
  useEffect(() => {
    if (isClickScrollingRef.current) return;

    const targetIdx = count + activeChapterIdx;
    isClickScrollingRef.current = true;
    containerRef.current?.scrollTo({
      left: getCenteredScrollLeft(targetIdx),
      behavior: "smooth",
    });

    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 400);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChapterId]);

  // Infinite manual scroll wrap
  const handleScroll = () => {
    if (isClickScrollingRef.current) return;
    const container = containerRef.current;
    if (!container) return;

    const singleSetWidth = container.scrollWidth / 3;
    if (singleSetWidth <= 0) return;

    // Scrolled too far left -> jump forward by 1 full set
    if (container.scrollLeft < singleSetWidth * 0.4) {
      container.scrollLeft += singleSetWidth;
      setVisualIndex((prev) => (prev < count ? prev + count : prev));
    }
    // Scrolled too far right -> jump backward by 1 full set
    else if (container.scrollLeft > singleSetWidth * 1.6) {
      container.scrollLeft -= singleSetWidth;
      setVisualIndex((prev) => (prev >= count * 2 ? prev - count : prev));
    }
  };

  // Allow vertical mouse wheel to scroll horizontally
  const handleWheel = (e: React.WheelEvent<HTMLElement>) => {
    const container = containerRef.current;
    if (!container) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      container.scrollLeft += e.deltaY;
    }
  };

  const handleSelect = (chapter: GuideChapter, idx: number) => {
    isClickScrollingRef.current = true;
    setVisualIndex(idx);
    containerRef.current?.scrollTo({
      left: getCenteredScrollLeft(idx),
      behavior: "smooth",
    });
    onSelectChapter(chapter);

    // Normalize index back into the middle set after smooth scroll finishes
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      const container = containerRef.current;
      const middleIndex = count + (idx % count);
      if (container && middleIndex !== idx) {
        container.scrollTo({
          left: getCenteredScrollLeft(middleIndex),
          behavior: "instant",
        });
        setVisualIndex(middleIndex);
      }
      isClickScrollingRef.current = false;
    }, 380);
  };

  return (
    <nav
      ref={containerRef}
      onScroll={handleScroll}
      onWheel={handleWheel}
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
            className={`relative flex h-9 shrink-0 cursor-pointer items-center px-3 text-base whitespace-nowrap transition-colors ${
              isVisualActive
                ? "font-semibold text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span>
              {chapter.chapterNumber}. {chapter.title}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
