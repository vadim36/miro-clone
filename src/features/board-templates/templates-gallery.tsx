import { cn } from "@/shared/lib/css";
import { Button } from "@/shared/ui/kit/button";
import { ScrollArea } from "@/shared/ui/kit/scroll-area";
import { PlusIcon } from "lucide-react";

const templates = [
  {
    id: "1",
    name: "Template 1",
    description: "Template 1 description",
    thumbnail: "https://via.placeholder.com/150",
  },
  {
    id: "2",
    name: "Template 2",
    description: "Template 2 description",
    thumbnail: "https://via.placeholder.com/150",
  },
  {
    id: "3",
    name: "Template 3",
    description: "Template 3 description",
    thumbnail: "https://via.placeholder.com/150",
  },
  {
    id: "4",
    name: "Template 4",
    description: "Template 4 description",
    thumbnail: "https://via.placeholder.com/150",
  },
];

export function TemplatesGallery({ className }: { className?: string }) {
  return (
    <ScrollArea>
      <div className={cn("flex gap-4", className)}>
        {templates.map((template) => (
          <div
            className="group rounded-lg hover:border-primary relative cursor-pointer border p-4 transition-colors"
            key={template.id}
          >
            <div className="aspect-video mb-4 bg-gray-600 text-gray-300 p-2 rounded-md overflow-hidden text-nowrap">
              <img
                src={template.thumbnail}
                alt={template.name}
                className="w-full h-full"
              />
            </div>
            <div className="mb-1 font-medium">{template.name}</div>
            <p className="text-sm text-gray-500">{template.description}</p>
            <Button
              className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity"
              size="sm"
            >
              <PlusIcon className="mr-2 size-4" />
              Использовать
            </Button>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
