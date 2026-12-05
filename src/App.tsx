import { useRef, useState } from "react";
import { guideChapters } from "@/data";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopicView } from "@/components/guide/TopicView";

/**
 * Root application shell for the Rockbell International Software documentation guide.
 * Coordinates active chapter/sub-topic state, smooth scrolling, global search jumps,
 * and scroll-spy locking so programmatic scrolls don't fight the sidebar indicator.
 */
export function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    guideChapters[0]?.id || "get-started",
  );
  const [activeTopicId, setActiveTopicId] = useState<string>(
    guideChapters[0]?.topics[0]?.id || "",
  );

  // Prevents the scroll-spy listener from overriding `activeTopicId` mid-smooth-scroll
  const isClickScrolling = useRef(false);
  const scrollTimeout = useRef<number | null>(null);

  const activeChapter =
    guideChapters.find((c) => c.id === activeChapterId) || guideChapters[0];

  /**
   * Temporarily pauses scroll-spy updates for `duration` ms while a programmatic
   * smooth scroll is in flight, resetting the timer if another jump occurs early.
   */
  const lockScrollSpy = (duration = 750) => {
    isClickScrolling.current = true;
    if (scrollTimeout.current) {
      window.clearTimeout(scrollTimeout.current);
    }
    scrollTimeout.current = window.setTimeout(() => {
      isClickScrolling.current = false;
    }, duration);
  };

  /** Highlights the chosen sub-topic immediately and smoothly scrolls its section into view */
  const scrollToTopic = (topicId: string) => {
    lockScrollSpy();
    setActiveTopicId(topicId);

    // Wait one animation frame so newly switched chapters render their DOM targets first
    requestAnimationFrame(() => {
      const el = document.getElementById(topicId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  /** Switches the active chapter, resets the sidebar to its first sub-topic, and scrolls to top */
  const handleSelectChapter = (chapter: (typeof guideChapters)[number]) => {
    lockScrollSpy();
    setActiveChapterId(chapter.id);
    setActiveTopicId(chapter.topics[0]?.id || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /** Locates the parent chapter of a search result, switches to it, and scrolls to the sub-topic */
  const handleSelectFromSearch = (topicId: string) => {
    for (const chapter of guideChapters) {
      if (chapter.topics.some((t) => t.id === topicId)) {
        setActiveChapterId(chapter.id);
        break;
      }
    }
    scrollToTopic(topicId);
  };

  /** Updates the highlighted sidebar item during manual user scrolling */
  const handleScrollSpyChange = (topicId: string) => {
    if (!isClickScrolling.current) {
      setActiveTopicId(topicId);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Top Navigation Bar & Command Search */}
      <Navbar
        chapters={guideChapters}
        activeChapterId={activeChapter.id}
        onSelectChapter={handleSelectChapter}
        onSelectTopic={handleSelectFromSearch}
      />

      {/* Main Two-Column Reader Layout */}
      <div className="mx-auto flex w-full flex-1 flex-row">
        <Sidebar
          chapter={activeChapter}
          activeTopicId={activeTopicId}
          onSelectTopic={scrollToTopic}
        />

        <TopicView
          chapter={activeChapter}
          onActiveTopicChange={handleScrollSpyChange}
        />
      </div>

      {/* Page Footer */}
      <footer className="border-t border-border bg-background py-4 text-center text-xs text-muted-foreground">
        Copyright © Rockbell International Software Pte Ltd. All Rights
        Reserved.
      </footer>
    </div>
  );
}

export default App;
