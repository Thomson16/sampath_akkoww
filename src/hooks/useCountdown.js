import { useState, useEffect } from "react";

export function useCountdown() {
  const getTimeSinceStart = () => {
    const startDate = new Date(2025, 9, 24, 0, 0, 0); // Oct 24, 2025
    const now = new Date();

    const diff = now - startDate;

    if (diff <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isBirthday: false,
      };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      isBirthday: false,
    };
  };

  const [time, setTime] = useState(getTimeSinceStart());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getTimeSinceStart());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return time;
}