import { describe, it, expect, vi, afterEach } from "vitest";
import { formatChatDate } from "../formatDate";

describe("formatChatDate", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("возвращает только время для сегодняшней даты", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-11T18:00:00"));

    const result = formatChatDate(new Date("2026-08-11T14:30:00"));
    expect(result).toBe("14:30");
  });

  it('возвращает "Вчера, HH:MM" для вчерашней даты', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-11T10:00:00"));

    const result = formatChatDate(new Date("2026-08-10T22:36:00"));
    expect(result).toBe("Вчера, 22:36");
  });

  it("возвращает день недели с временем для более старой даты", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-11T10:00:00"));

    const result = formatChatDate(new Date("2026-08-08T21:58:00")); // 3 дня назад
    expect(result).toMatch(/^[а-я]{2}, \d{2}:\d{2}$/i);
  });
});
