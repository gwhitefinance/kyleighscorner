"use client";

import { useState, useEffect } from "react";

type CountdownProps = {
  date: string;
};

export function Countdown({ date }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(date).getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [date]);

  if (!hasMounted) {
    return null;
  }
  
  if (new Date(date).getTime() < new Date().getTime()) {
    return null;
  }

  return (
    <div className="mb-8 text-center">
      <h2 className="text-2xl font-headline text-primary">Until I see you again...</h2>
      <div className="flex justify-center gap-4 mt-2 text-foreground">
        <div>
          <span className="text-4xl font-bold">{String(timeLeft.days).padStart(2, "0")}</span>
          <span className="block text-sm">Days</span>
        </div>
        <div>
          <span className="text-4xl font-bold">{String(timeLeft.hours).padStart(2, "0")}</span>
          <span className="block text-sm">Hours</span>
        </div>
        <div>
          <span className="text-4xl font-bold">{String(timeLeft.minutes).padStart(2, "0")}</span>
          <span className="block text-sm">Minutes</span>
        </div>
        <div>
          <span className="text-4xl font-bold">{String(timeLeft.seconds).padStart(2, "0")}</span>
          <span className="block text-sm">Seconds</span>
        </div>
      </div>
    </div>
  );
}
