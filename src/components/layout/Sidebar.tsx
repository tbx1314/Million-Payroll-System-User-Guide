import type { GuideChapter } from "@/types/guide";
import {
  BounceSidebar,
  type BounceSidebarItem,
} from "@/components/motion/bounce-sidebar";

interface SidebarProps {
  /** Active chapter whose sub-topics populate the sidebar list */
  chapter: GuideChapter;
  /** Currently highlighted sub-topic ID */
  activeTopicId: string;
  /** Callback fired when a user clicks a sub-topic item to scroll to it */
  onSelectTopic: (topicId: string) => void;
}

/**
 * Sticky left-hand table of contents for the active chapter.
 * Maps chapter sub-topics into `BounceSidebar` items and stays pinned below the navbar.
 */
export function Sidebar({
  chapter,
  activeTopicId,
  onSelectTopic,
}: SidebarProps) {
  // Convert chapter sub-topics into the `{ id, label }` structure expected by BounceSidebar
  const sidebarItems: BounceSidebarItem[] = chapter.topics.map((topic) => ({
    id: topic.id,
    label: topic.title,
  }));

  // Hide the sidebar completely if the selected chapter has no sub-topics yet
  if (sidebarItems.length === 0) return null;

  return (
    <aside className="w-56 shrink-0 pl-4 lg:w-64 lg:pl-6">
      {/* Pinned container offset by the 4rem (64px) sticky top navbar */}
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center overflow-y-auto py-6">
        <BounceSidebar
          items={sidebarItems}
          value={activeTopicId}
          onValueChange={onSelectTopic}
          ariaLabel={`${chapter.title} sub-topics`}
        />
      </div>
    </aside>
  );
}
