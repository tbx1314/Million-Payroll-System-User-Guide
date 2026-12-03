import { useEffect, useMemo, useState } from "react";
import rockbellLogo from "@/assets/rockbell_logo.png";
import type { GuideChapter } from "@/types/guide";
import { ChapterNavPicker } from "./ChapterNavPicker";
import {
  MorphingSearch,
  type MorphingSearchItem,
} from "@/components/motion/morphing-search";
import { FileText } from "lucide-react";

interface NavbarProps {
  chapters: GuideChapter[];
  activeChapterId: string;
  onSelectChapter: (chapter: GuideChapter) => void;
  onSelectTopic: (topicId: string) => void;
}

export function Navbar({
  chapters,
  activeChapterId,
  onSelectChapter,
  onSelectTopic,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  // Ensure pressing Esc always closes the search modal
  useEffect(() => {
    if (!searchOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [searchOpen]);

  const searchItems: MorphingSearchItem[] = useMemo(() => {
    return chapters.flatMap((chapter) =>
      chapter.topics.map((topic) => ({
        id: topic.id,
        title: topic.title,
        description: `Ch. ${chapter.chapterNumber}: ${chapter.title}${
          topic.menuPath ? ` · ${topic.menuPath}` : ""
        }`,
        keywords: [
          chapter.title,
          topic.menuPath ?? "",
          ...topic.steps.map((s) => s.instruction),
        ],
        icon: FileText,
      })),
    );
  }, [chapters]);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        {/* 1. Company Logo */}
        <div className="flex h-10 shrink-0 items-center">
          <img
            src={rockbellLogo}
            alt="Rockbell Software Pte Ltd"
            className="h-4 w-auto object-contain"
          />
        </div>

        <div className="h-5 w-px shrink-0 bg-slate-200" />

        {/* 2. Infinite Loop Chapter Picker */}
        <div className="min-w-0 flex-1">
          <ChapterNavPicker
            chapters={chapters}
            activeChapterId={activeChapterId}
            onSelectChapter={onSelectChapter}
          />
        </div>

        {/* 3. Morphing Search Bar */}
        <div className="flex h-2 w-48 shrink-0 items-center sm:w-55">
          <MorphingSearch
            items={searchItems}
            open={searchOpen}
            onOpenChange={setSearchOpen}
            placeholder="Search guide..."
            onSelect={(item) => {
              onSelectTopic(item.id);
              setSearchOpen(false);
            }}
          />
        </div>
      </div>
    </header>
  );
}
