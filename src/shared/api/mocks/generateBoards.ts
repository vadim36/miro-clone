import type { ApiSchemas } from "..";

export function generateBoards(count: number): ApiSchemas["Board"][] {
  const boards: ApiSchemas["Board"][] = [];

  for (let i = 0; i < count; i++) {
    boards.push(generateNewBoard());
  }

  return JSON.parse(JSON.stringify(boards));
}

export function generateNewBoard(): ApiSchemas["Board"] {
  const createdAt = randomDate();

  return {
    id: crypto.randomUUID(),
    name: generateBoardName(),
    createdAt,
    updatedAt: new Date(
      Math.min(
        // Прибавляем 10 дней от создания
        new Date(createdAt).getTime() + Math.random() * 86400000 * 10,
        new Date().getTime(),
      ),
    ).toISOString(),
    lastOpenedAt: new Date(
      Math.min(
        // Прибавляем 5 дней от создания
        new Date(createdAt).getTime() + Math.random() * 86400000 * 5,
        new Date().getTime(),
      ),
    ).toISOString(),
    isFavorite: Math.random() > 0.7,
  };
}

// Рандомный день в диапазоне ближайших 30 дней
function randomDate() {
  const start = new Date();
  start.setDate(start.getDate() - 30);
  const end = new Date();
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime()),
  ).toISOString();
}

function generateBoardName() {
  const adjectives = [
    "Стратегический",
    "Креативный",
    "Инновационный",
    "Годовой",
    "Квартальный",
    "Важный",
    "Срочный",
    "Ключевой",
    "Долгосрочный",
    "Оперативный",
    "Тактический",
    "Аналитический",
    "Исследовательский",
  ];

  const nouns = [
    "План",
    "Проект",
    "Дизайн",
    "Отчет",
    "Анализ",
    "Концепт",
    "Процесс",
    "Прототип",
    "Обзор",
    "Презентация",
    "Маркетинг",
    "Разработка",
    "Бюджет",
    "Исследование",
    "Запуск",
    "Совещание",
  ];

  const themes = [
    "Продукта",
    "Команды",
    "Компании",
    "Кампании",
    "Стратегии",
    "Рынка",
    "Бренда",
    "Бизнеса",
    "Проекта",
    "Квартала",
    "Года",
    "Пользователя",
    "Клиента",
  ];

  const randomAdjective =
    adjectives[Math.floor(Math.random() * adjectives.length)];
  const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
  const randomTheme = themes[Math.floor(Math.random() * themes.length)];

  return `${randomAdjective} ${randomNoun} ${randomTheme}`;
}
