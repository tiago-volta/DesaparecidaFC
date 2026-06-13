import { useEffect, useRef, useState } from "react";

export const FEED_WIDTH = 1080;
export const FEED_HEIGHT = 1350;

/** Canvas fixo 1080×1350 escalado uniformemente para caber no preview. */
export function FeedCanvas({ children }: { children: React.ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const update = () => {
      const sw = host.clientWidth / FEED_WIDTH;
      const sh = host.clientHeight / FEED_HEIGHT;
      setScale(Math.min(sw, sh));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: FEED_WIDTH * scale,
          height: FEED_HEIGHT * scale,
          position: "relative",
          flexShrink: 0,
        }}
      >
        <div
          data-feed-canvas
          style={{
            width: FEED_WIDTH,
            height: FEED_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
