import { Skeleton } from "@/shared/ui/kit/skeleton";
import type { ViewMode } from "./view-mode-toggle";
import type React from "react";

export function BoardsListLayout({
  header,
  filters,
  children,
  sidebar,
  templates,
}: {
  header: React.ReactNode;
  filters?: React.ReactNode;
  children?: React.ReactNode;
  sidebar?: React.ReactNode;
  templates?: React.ReactNode;
}) {
  return (
    <div className="container mx-auto p-4 pt-8 flex flex-col gap-6">
      <div className="flex gap-4 md:flex-row flex-col">
        {sidebar}
        <div className="flex-1">
          {templates && (
            <div className="rounded-mg bg-gray-100 p-4 mb-7">{templates}</div>
          )}
          {header}
          {filters}
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function BoardsListLayoutHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-5 mb-6">
      <div className="flex-1">
        <h1 className="text-2xl font-bold mb-6">{title}</h1>
        {description && <p className="text-color-500">{description}</p>}
      </div>

      {actions}
    </div>
  );
}

export function BoardsListLayoutFilters({
  sort,
  filters,
  actions,
}: {
  sort?: React.ReactNode;
  filters?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-6 whitespace-nowrap">
      {filters && (
        <div className="flex items-center gap-3">
          <p className="text-sm text-gray-500">Фильтрация по:</p>
          {filters}
        </div>
      )}
      {sort && (
        <div className="flex items-center gap-3">
          <p className="text-sm text-gray-500">Сортировка по:</p>
          {sort}
        </div>
      )}
      {actions && <div className="ml-auto">{actions}</div>}
    </div>
  );
}

export function BoardsListLayoutContent({
  isEmpty,
  isPending,
  isPendingNext,
  hasCursor,
  cursorRef,
  mode,
  renderList,
  renderCards,
  children,
}: {
  isEmpty?: boolean;
  isPending?: boolean;
  isPendingNext?: boolean;
  hasCursor?: boolean;
  cursorRef?: React.Ref<HTMLDivElement>;
  mode: ViewMode;
  renderList?: () => React.ReactNode;
  renderCards?: () => React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section>
      {isPending && <h2 className="text-center py-10">Загрузка...</h2>}

      {isEmpty && !isPending && (
        <h2 className="text-center py-10">Доски не найдены</h2>
      )}

      {mode === "list" && renderList && (
        <BoardsListLayoutList>{renderList()}</BoardsListLayoutList>
      )}

      {mode === "cards" && renderCards && (
        <BoardsListLayoutCards>{renderCards()}</BoardsListLayoutCards>
      )}

      {!isPending && children}

      {hasCursor && (
        <div ref={cursorRef} className="py-8 text-center">
          {isPendingNext &&
            {
              list: (
                <BoardsListLayoutList>
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </BoardsListLayoutList>
              ),
              cards: (
                <BoardsListLayoutCards>
                  <Skeleton className="h-40 w-full" />
                  <Skeleton className="h-40 w-full" />
                  <Skeleton className="h-40 w-full" />
                </BoardsListLayoutCards>
              ),
            }[mode]}
        </div>
      )}
    </section>
  );
}

export function BoardsListLayoutCards({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {children}
    </ul>
  );
}

export function BoardsListLayoutList({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ul className="flex flex-col gap-2">{children}</ul>;
}

export function BoardsLayoutContentGroups({
  groups,
}: {
  groups: {
    title: string;
    items: React.ReactNode;
  }[];
}) {
  return (
    <div className="flex flex-col gap-2">
      {groups.map((group) => (
        <div key={group.title}>
          <strong className="text-lg font-bold mb-2">{group.title}</strong>
          {group.items}
        </div>
      ))}
    </div>
  );
}
