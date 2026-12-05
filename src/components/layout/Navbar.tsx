import { useMemo } from "react";
import rockbellLogo from "@/assets/rockbell_logo.png";
import type { GuideChapter } from "@/types/guide";
import { ChapterNavPicker } from "./ChapterNavPicker";
import {
  MorphingSearch,
  type MorphingSearchItem,
} from "@/components/motion/morphing-search";
import { FileText } from "lucide-react";

interface NavbarProps {
  /** All guide chapters used to populate the chapter picker and global search index */
  chapters: GuideChapter[];
  /** Currently selected chapter ID */
  activeChapterId: string;
  /** Callback fired when the user selects a chapter in the top bar */
  onSelectChapter: (chapter: GuideChapter) => void;
  /** Callback fired when the user selects a sub-topic from search results */
  onSelectTopic: (topicId: string) => void;
}

/**
 * Sticky top navigation bar housing the Rockbell brand logo,
 * horizontal chapter selector (`ChapterNavPicker`), and command search (`MorphingSearch`).
 */
export function Navbar({
  chapters,
  activeChapterId,
  onSelectChapter,
  onSelectTopic,
}: NavbarProps) {
  // Flatten all chapters and sub-topics into searchable items (matching title, menu path, and step instructions)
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
          ...topic.steps.flatMap((s) => [
            s.instruction,
            ...(s.subNotes ?? []),
            ...(s.fieldHints?.flatMap((h) => [h.field, h.description]) ?? []),
            s.callout?.content ?? "",
          ]),
        ],
        icon: FileText,
      })),
    );
  }, [chapters]);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        {/* 1. Company Brand Logo */}
        <div className="flex h-10 shrink-0 items-center">
          <img
            src={rockbellLogo}
            alt="Rockbell Software Pte Ltd"
            className="h-6 w-auto object-contain"
          />
        </div>

        {/* Vertical Divider */}
        <div className="h-5 w-px shrink-0 bg-border" />

        {/* 2. Infinite Loop Chapter Picker */}
        <div className="min-w-0 flex-1">
          <ChapterNavPicker
            chapters={chapters}
            activeChapterId={activeChapterId}
            onSelectChapter={onSelectChapter}
          />
        </div>

        {/* 3. Morphing Command Search Bar */}
        <div className="w-36 shrink-0 sm:w-72">
          <MorphingSearch
            items={searchItems}
            placeholder="Search guide..."
            onSelect={(item) => onSelectTopic(item.id)}
          />
        </div>
      </div>
    </header>
  );
}
