export function formatChatDate(date: string | Date): string {
  const target = new Date(date);
  const now = new Date();

  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const targetDay = new Date(target);
  targetDay.setHours(0, 0, 0, 0);

  const time = target.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (targetDay.getTime() === today.getTime()) {
    return time;
  }

  if (targetDay.getTime() === yesterday.getTime()) {
    return `Вчера, ${time}`;
  }

  const weekday = target.toLocaleDateString("ru-RU", {
    weekday: "short",
  });

  return `${weekday}, ${time}`;
}
