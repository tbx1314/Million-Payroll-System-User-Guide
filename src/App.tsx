import { useRef, useState } from "react";
import { guideChapters } from "@/data";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopicView } from "@/components/guide/TopicView";

export function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    guideChapters[0]?.id || "get-started",
  );
  const [activeTopicId, setActiveTopicId] = useState<string>(
    guideChapters[0]?.topics[0]?.id || "",
  );

  const isClickScrolling = useRef(false);
  const scrollTimeout = useRef<number | null>(null);

  const activeChapter =
    guideChapters.find((c) => c.id === activeChapterId) || guideChapters[0];

  const lockScrollSpy = (duration = 750) => {
    isClickScrolling.current = true;
    if (scrollTimeout.current) {
      window.clearTimeout(scrollTimeout.current);
    }
    scrollTimeout.current = window.setTimeout(() => {
      isClickScrolling.current = false;
    }, duration);
  };

  const scrollToTopic = (topicId: string) => {
    lockScrollSpy();
    setActiveTopicId(topicId);
    requestAnimationFrame(() => {
      const el = document.getElementById(topicId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const handleSelectChapter = (chapter: (typeof guideChapters)[number]) => {
    lockScrollSpy();
    setActiveChapterId(chapter.id);
    setActiveTopicId(chapter.topics[0]?.id || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectFromSearch = (topicId: string) => {
    for (const chapter of guideChapters) {
      if (chapter.topics.some((t) => t.id === topicId)) {
        setActiveChapterId(chapter.id);
        break;
      }
    }
    scrollToTopic(topicId);
  };

  const handleScrollSpyChange = (topicId: string) => {
    if (!isClickScrolling.current) {
      setActiveTopicId(topicId);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar
        chapters={guideChapters}
        activeChapterId={activeChapter.id}
        onSelectChapter={handleSelectChapter}
        onSelectTopic={handleSelectFromSearch}
      />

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

      <footer className="border-t border-border bg-background py-4 text-center text-xs text-muted-foreground">
        Copyright © Rockbell International Software Pte Ltd. All Rights
        Reserved.
      </footer>
    </div>
  );
}

export default App;
