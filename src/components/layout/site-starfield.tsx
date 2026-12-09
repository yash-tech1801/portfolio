import type { CSSProperties } from "react";

const backgroundStars = [
  [5, 34], [8, 15], [9, 82], [15, 51], [18, 9], [19, 93], [25, 78],
  [28, 17], [31, 60], [34, 90], [36, 34], [40, 7], [43, 69], [47, 40],
  [54, 91], [56, 6], [59, 29], [62, 74], [65, 43], [67, 12], [71, 91],
  [74, 52], [79, 8], [83, 80], [86, 39], [89, 20], [92, 59], [96, 89],
  [3, 65], [13, 27], [24, 43], [38, 53], [49, 17], [60, 92], [72, 36], [95, 9],
] as const;

export function SiteStarfield() {
  return (
    <div className="site-starfield" aria-hidden="true">
      {backgroundStars.map(([x, y], index) => (
        <span className="site-background-star" key={x} style={{
          left: `${x}%`, top: `${y}%`,
          "--twinkle-duration": `${2.8 + (index * 13 % 39) / 10}s`,
          "--twinkle-delay": `${-(index * 17 % 53) / 10}s`,
          "--star-size": `${1 + (index * 7 % 5) / 4}px`,
        } as CSSProperties} />
      ))}
      <span className="site-meteor" />
      <span className="site-meteor" />
    </div>
  );
}
