import type { GuideChapter } from "@/types/guide";
import {
  BounceSidebar,
  type BounceSidebarItem,
} from "@/components/motion/bounce-sidebar";

interface SidebarProps {
  chapter: GuideChapter;
  activeTopicId: string;
  onSelectTopic: (topicId: string) => void;
}

export function Sidebar({
  chapter,
  activeTopicId,
  onSelectTopic,
}: SidebarProps) {
  const sidebarItems: BounceSidebarItem[] = chapter.topics.map((topic) => ({
    id: topic.id,
    label: topic.title,
  }));

  if (sidebarItems.length === 0) return null;

  return (
    <aside className="w-56 shrink-0 pl-4 lg:w-64 lg:pl-6">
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
