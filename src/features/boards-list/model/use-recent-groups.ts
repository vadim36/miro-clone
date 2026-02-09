import type { ApiSchemas } from "@/shared/api";

type BoardsGroup = {
  title: string;
  items: ApiSchemas["Board"][];
};

const RecentGroups = {
  Today: "Сегодня",
  Yesterday: "Вчера",
  LastMonth: "В прошлом месяце",
} as const;

export function useRecentGroups(boards: ApiSchemas["Board"][]): BoardsGroup[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const lastMonth = new Date(today);
  lastMonth.setMonth(lastMonth.getMonth() - 1);

  const groups = boards.reduce<BoardsGroup[]>((acc, board) => {
    const lastOpenedAt = new Date(board.lastOpenedAt);
    lastOpenedAt.setHours(0, 0, 0, 0);
    let groupTitle: string;

    switch (lastOpenedAt.getTime()) {
      case today.getTime():
        groupTitle = RecentGroups.Today;
        break;
      case yesterday.getTime():
        groupTitle = RecentGroups.Yesterday;
        break;
      default:
        groupTitle = RecentGroups.LastMonth;
    }

    const group = acc.find((g) => g.title === groupTitle);
    if (group != null) {
      group.items.push(board);
    } else {
      acc.push({ title: groupTitle, items: [board] });
    }

    return acc;
  }, []);

  const groupOrder = [
    RecentGroups.Today,
    RecentGroups.Yesterday,
    RecentGroups.LastMonth,
  ];
  return groupOrder
    .map((group) => groups.find((g) => g.title === group))
    .filter((group) => group !== undefined);
}
