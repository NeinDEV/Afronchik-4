import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);

// Butun bot O'zbekiston (GMT+5) vaqti bo'yicha ishlaydi, server qayerda
// joylashganidan qat'i nazar (Render serverlari odatda UTC bo'ladi).
export const TZ = "Asia/Tashkent";

/** Joriy vaqtni Toshkent vaqti bo'yicha qaytaradi */
export function nowTashkent() {
  return dayjs().tz(TZ);
}

/** Berilgan Date/ISO qiymatni Toshkent vaqtiga o'giradi */
export function toTashkent(date: Date | string) {
  return dayjs(date).tz(TZ);
}

/** "HH:mm" formatidagi vaqtni bugungi (yoki berilgan) Toshkent sanasiga biriktiradi */
export function combineDateAndTime(baseDate: dayjs.Dayjs, hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return baseDate.tz(TZ).hour(h).minute(m).second(0).millisecond(0);
}

/** Ikki vaqt orasidagi farqni daqiqalarda qaytaradi (b - a) */
export function diffMinutes(a: dayjs.Dayjs, b: dayjs.Dayjs) {
  return b.diff(a, "minute");
}

/** Ikki vaqt orasidagi farqni soatlarda (kasr bilan) qaytaradi */
export function diffHours(a: Date, b: Date): number {
  const ms = b.getTime() - a.getTime();
  return Math.round((ms / (1000 * 60 * 60)) * 100) / 100;
}

export function formatDateTime(date: Date | string) {
  return toTashkent(date).format("DD.MM.YYYY HH:mm");
}

export function formatTime(date: Date | string) {
  return toTashkent(date).format("HH:mm");
}

export function formatDate(date: Date | string) {
  return toTashkent(date).format("DD.MM.YYYY");
}

export { dayjs };
