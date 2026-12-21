import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
  padded: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  ariaLabel: string;
}

const pad2 = (value: number): string => String(value).padStart(2, '0');

function computeCountdown(targetTimestamp: number): CountdownState {
  const diffMs = Math.max(0, targetTimestamp - Date.now());
  const isLive = diffMs <= 0;

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const ariaLabel = isLive
    ? 'Launch countdown complete. We are live.'
    : `${days} ${days === 1 ? 'day' : 'days'}, ${hours} ${hours === 1 ? 'hour' : 'hours'}, ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}, ${seconds} ${seconds === 1 ? 'second' : 'seconds'} remaining until launch`;

  return {
    days,
    hours,
    minutes,
    seconds,
    isLive,
    padded: {
      days: pad2(days),
      hours: pad2(hours),
      minutes: pad2(minutes),
      seconds: pad2(seconds),
    },
    ariaLabel,
  };
}

/**
 * Computes remaining time until `targetDate` every second using wall-clock time
 * so tab sleep or throttling never causes drift.
 */
export function useCountdown(targetDate: string | number | Date): CountdownState {
  const targetTimestamp = new Date(targetDate).getTime();
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    computeCountdown(targetTimestamp)
  );

  useEffect(() => {
    setCountdown(computeCountdown(targetTimestamp));

    const timerId = window.setInterval(() => {
      setCountdown(computeCountdown(targetTimestamp));
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, [targetTimestamp]);

  return countdown;
}
