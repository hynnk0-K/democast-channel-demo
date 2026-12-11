import { differenceInHours, differenceInMinutes, format, isSameDay, parseISO } from "date-fns";
import dayjs from "dayjs";
import "dayjs/locale/ko";

export function formatToKST(dateString) {
  if (!dateString) return "";

  const noTZ = dateString.replace(/(\+|\-)\d{2}:\d{2}$/, "");

  const date = new Date(noTZ);

  return format(date, "yyyy.MM.dd HH:mm");
}

export function formatDate(dateString) {
  if (!dateString) return "";

  const noTZ = dateString.replace(/(\+|\-)\d{2}:\d{2}$/, "");

  const date = new Date(noTZ);

  return format(date, "yyyy.MM.dd");
}

export function formatRaw(isoDate) {
  if (!isoDate) return "";

  const [datePart, timePart] = isoDate.split("T");
  const date = datePart.replace(/-/g, ".");
  const time = timePart?.slice(0, 5);

  return `${date} ${time}`;
}

export function formatKoreanDate(dateString) {
  if (!dateString) return "";

  const noTZ = dateString.replace(/(\+|\-)\d{2}:\d{2}$/, "");

  const [datePart, timePart] = noTZ.split("T");
  if (!datePart || !timePart) return "";

  const [year, month, day] = datePart.split("-");
  if (!year || !month || !day) return "";

  const [hh, mm] = timePart.split(":");
  let hour = Number(hh);
  const minute = mm;

  const ampm = hour < 12 ? "오전" : "오후";

  hour = hour % 12;
  if (hour === 0) hour = 12;

  return `${year}. ${month}. ${day}. ${ampm} ${hour}:${minute}`;
}

export function getTodayDate() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
}

export function timeAgo(dateString) {
  if (!dateString) return "";

  const noTZ = dateString.replace(/(\+|\-)\d{2}:\d{2}$/, "");

  const date = new Date(noTZ);
  const now = new Date();

  const isToday = isSameDay(date, now);

  if (isToday) {
    const diffMin = differenceInMinutes(now, date);

    if (diffMin < 1) return "방금 전";
    if (diffMin < 60) return `${diffMin}분 전`;

    const diffHour = differenceInHours(now, date);
    return `${diffHour}시간 전`;
  }

  return format(date, "yyyy.MM.dd HH:mm");
}

export const formatKoreanTime = value => {
  return dayjs(value).format("YYYY.MM.DD A h:mm");
};
