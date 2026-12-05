import { useEffect, useRef, useState } from "react";
import type { GuideChapter } from "@/types/guide";

interface ChapterNavPickerProps {
  /** Ordered list of all guide chapters */
  chapters: GuideChapter[];
  /** Currently active chapter ID */
  activeChapterId: string;
  /** Callback fired when the user clicks a chapter button */
  onSelectChapter: (chapter: GuideChapter) => void;
}

/**
 * Horizontal infinite-loop chapter selector for the top navbar.
 * Renders three concatenated copies of the chapter list so users can scroll
 * endlessly in either direction while keeping the selected chapter centered.
 */
export function ChapterNavPicker({
  chapters,
  activeChapterId,
  onSelectChapter,
}: ChapterNavPickerProps) {
  const containerRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // Prevents scroll listeners from fighting programmatic smooth scrolls
  const isClickScrollingRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);
  const count = chapters.length;

  // Triple the chapter list to create a seamless left/right wrap buffer
  const loopedChapters = [...chapters, ...chapters, ...chapters];

  const activeChapterIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId),
  );

  // Track the active button index inside the 3x buffer (starts in the middle set)
  const [visualIndex, setVisualIndex] = useState<number>(
    count + activeChapterIdx,
  );
  const [prevChapterId, setPrevChapterId] = useState<string>(activeChapterId);

  // Sync `visualIndex` during render when `activeChapterId` changes externally (e.g. from Search)
  if (activeChapterId !== prevChapterId) {
    setPrevChapterId(activeChapterId);
    if (loopedChapters[visualIndex]?.id !== activeChapterId) {
      setVisualIndex(count + activeChapterIdx);
    }
  }

  /** Calculates the `scrollLeft` offset needed to center the button at `index` */
  const getCenteredScrollLeft = (index: number) => {
    const container = containerRef.current;
    const el = itemRefs.current[index];
    if (!container || !el) return 0;
    return el.offsetLeft - container.clientWidth / 2 + el.clientWidth / 2;
  };

  // Center the initial active chapter immediately on mount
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

  // Smoothly scroll to center the chapter when `activeChapterId` updates externally (e.g. via Search)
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

  // Seamlessly teleport scroll position by one full chapter set when nearing either edge
  const handleScroll = () => {
    if (isClickScrollingRef.current) return;
    const container = containerRef.current;
    if (!container) return;

    const singleSetWidth = container.scrollWidth / 3;
    if (singleSetWidth <= 0) return;

    // Scrolled into the first copy -> jump forward by 1 full set into the middle copy
    if (container.scrollLeft < singleSetWidth * 0.4) {
      container.scrollLeft += singleSetWidth;
      setVisualIndex((prev) => (prev < count ? prev + count : prev));
    }
    // Scrolled into the third copy -> jump backward by 1 full set into the middle copy
    else if (container.scrollLeft > singleSetWidth * 1.6) {
      container.scrollLeft -= singleSetWidth;
      setVisualIndex((prev) => (prev >= count * 2 ? prev - count : prev));
    }
  };

  // Translate vertical mouse-wheel scrolling into horizontal chapter scrolling
  const handleWheel = (e: React.WheelEvent<HTMLElement>) => {
    const container = containerRef.current;
    if (!container) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      container.scrollLeft += e.deltaY;
    }
  };

  // Center the clicked chapter smoothly, then normalize its index back to the middle copy
  const handleSelect = (chapter: GuideChapter, idx: number) => {
    isClickScrollingRef.current = true;
    setVisualIndex(idx);
    containerRef.current?.scrollTo({
      left: getCenteredScrollLeft(idx),
      behavior: "smooth",
    });
    onSelectChapter(chapter);

    // Snap silently to the equivalent middle-set item once the smooth scroll completes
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
      // Soft edge fade mask on the left and right ends of the horizontal scroller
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
