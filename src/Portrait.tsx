import { useState, useRef, useEffect, lazy, Suspense } from "react";
import { points, tri } from "./surface.json";
const Face = lazy(() => import("./Face"));
const edges = tri.reduce(
  (str, v, i) =>
    str +
    (i % 3 ? "L" : "M") +
    points[v][0] +
    " " +
    points[v][1] +
    (i % 3 === 2 ? "Z" : ""),
  "",
);
export default function Portrait({ wire }: { wire: boolean }) {
  const host = useRef<HTMLDivElement>(null),
    target = useRef({ x: 0, y: 0 });
  const [active, set] = useState(false),
    [gl, enable] = useState(false);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = host.current!;
    const obs = new IntersectionObserver(([entry]) =>
      set(entry.isIntersecting),
    );
    obs.observe(el);
    const test = document.createElement("canvas").getContext("webgl2");
    if (test) {
      test.getExtension("WEBGL_lose_context")?.loseContext();
      enable(true);
    }
    const move = (e: PointerEvent) => {
      if (reduced || e.pointerType === "touch" || scrollY > innerHeight) return;
      const x = (e.clientX / innerWidth) * 2 - 1,
        y = (e.clientY / innerHeight) * 2 - 1;
      target.current = { x, y };
      el.style.transform =
        "translate3d(" +
        x * 8 +
        "px," +
        y * 5 +
        "px,0) rotate(" +
        x * 1.2 +
        "deg)";
    };
    addEventListener("pointermove", move);
    return () => {
      obs.disconnect();
      removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div ref={host} className="head">
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="outline" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.00039651 .0003308)"
              d="M0 3023V2380L70 2090Q103 1610 300 1555L603 1474L940 1458L987 1394L988 1265Q923 1171 909 1003Q904 936 930 873L931 798Q870 631 904 515L958 439L1028 408Q1155 304 1232 338L1301 353Q1383 247 1498 419Q1635 449 1660 579Q1701 723 1648 901Q1688 927 1636 1058Q1619 1134 1532 1146L1484 1286L1474 1450L1518 1528L1825 1616L2132 1761Q2221 1805 2239 2185L2308 3023Z"
            />
          </clipPath>
        </defs>
      </svg>
      <div className="cut">
        <div className="tone">
          <img
            src="./mohit.jpg"
            alt="Mohit Khairanar in a black blazer"
            fetchPriority="high"
          />
          {gl && active && (
            <Suspense>
              <Face target={target} />
            </Suspense>
          )}
        </div>
        <div className="lighting" />
        <svg
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--mx",
              e.clientX - r.left + "px",
            );
            e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
          }}
          className={"mesh " + (wire ? "on" : "")}
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
        >
          <path
            d={edges}
            fill="#180008"
            fillOpacity=".65"
            stroke="#ff2a54"
            strokeWidth=".00082"
          />
        </svg>
      </div>
    </div>
  );
}
