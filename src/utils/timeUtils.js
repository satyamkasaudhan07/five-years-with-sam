/**
 * Compute countdown remaining until a target ISO timestamp.
 */
export function getCountdown(targetISO, nowDate = new Date()) {
  const target = new Date(targetISO);
  const diffMs = target.getTime() - nowDate.getTime();
  if (diffMs <= 0) {
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { isPast: false, days, hours, minutes, seconds };
}

/**
 * Compute calendar-accurate elapsed years, months, days, hours, minutes, and seconds
 * since a starting ISO timestamp.
 */
export function getElapsedCalendarTime(startISO, nowDate = new Date()) {
  const start = new Date(startISO);
  if (nowDate <= start) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let years = nowDate.getFullYear() - start.getFullYear();
  let months = nowDate.getMonth() - start.getMonth();
  let days = nowDate.getDate() - start.getDate();
  let hours = nowDate.getHours() - start.getHours();
  let minutes = nowDate.getMinutes() - start.getMinutes();
  let seconds = nowDate.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const prevMonthLastDay = new Date(nowDate.getFullYear(), nowDate.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { years, months, days, hours, minutes, seconds };
}

export function pad2(num) {
  return String(num).padStart(2, '0');
}
