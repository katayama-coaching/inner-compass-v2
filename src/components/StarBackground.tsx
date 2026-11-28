"use client";

import { useMemo } from "react";

export default function StarBackground() {
  const stars = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 61 + 7) % 100}%`,
        duration: `${2 + (i % 3)}s`,
        delay: `${(i * 0.3) % 3}s`,
      })),
    []
  );

  return (
    <div className="star-bg">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: star.left,
            top: star.top,
            "--duration": star.duration,
            "--delay": star.delay,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
