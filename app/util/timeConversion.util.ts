import { ITimeBreakdown } from "../interface/timeBreakdown.interface";

export function convertSecondsToTime(totalSeconds: number): ITimeBreakdown {
  const SECONDS_PER_MINUTE = 60;
  const SECONDS_PER_HOUR = 3600; // 60 * 60
  const SECONDS_PER_DAY = 86400; // 24 * 3600
  const SECONDS_PER_MONTH = 2629800; // 30.44 * 86400
  const SECONDS_PER_YEAR = 31557600; // 365.25 days * 86400 seconds

  let remainingSeconds = totalSeconds;

  const years = Math.floor(remainingSeconds / SECONDS_PER_YEAR);
  remainingSeconds %= SECONDS_PER_YEAR;

  const months = Math.floor(remainingSeconds / SECONDS_PER_MONTH);
  remainingSeconds %= SECONDS_PER_MONTH;

  const days = Math.floor(remainingSeconds / SECONDS_PER_DAY);
  remainingSeconds %= SECONDS_PER_DAY;

  const hours = Math.floor(remainingSeconds / SECONDS_PER_HOUR);
  remainingSeconds %= SECONDS_PER_HOUR;

  const minutes = Math.floor(remainingSeconds / SECONDS_PER_MINUTE);
  remainingSeconds %= SECONDS_PER_MINUTE;

  const seconds = remainingSeconds;

  return {
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
  };
}