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
            <path d="M0.62998 0.12759 L0.61882 0.12679 L0.61882 0.12520 L0.62201 0.12440 L0.60287 0.11722 L0.60128 0.11563 L0.60287 0.11483 L0.59968 0.11483 L0.59729 0.11244 L0.59888 0.11164 L0.59649 0.11164 L0.57895 0.09410 L0.57177 0.08931 L0.55183 0.08054 L0.54386 0.08054 L0.53668 0.07416 L0.53110 0.07337 L0.52552 0.06938 L0.51196 0.06938 L0.50638 0.07177 L0.45853 0.07257 L0.45534 0.07496 L0.45295 0.08054 L0.44577 0.08054 L0.44817 0.08373 L0.44498 0.08453 L0.43700 0.09250 L0.41467 0.09250 L0.43381 0.09250 L0.43381 0.09410 L0.40670 0.09410 L0.39952 0.09569 L0.39713 0.09968 L0.39234 0.09968 L0.38915 0.10287 L0.38756 0.10925 L0.38357 0.11164 L0.38517 0.11324 L0.37879 0.11643 L0.37560 0.12360 L0.37002 0.12520 L0.37640 0.12600 L0.36683 0.12759 L0.37480 0.12759 L0.37480 0.12919 L0.37241 0.12919 L0.37560 0.12998 L0.36922 0.13477 L0.36045 0.13716 L0.35486 0.14593 L0.33812 0.16188 L0.33014 0.17305 L0.32456 0.17305 L0.33014 0.17464 L0.32536 0.17863 L0.32616 0.18262 L0.32376 0.18740 L0.31978 0.18820 L0.31898 0.20335 L0.31579 0.20654 L0.31180 0.20654 L0.31340 0.20973 L0.31100 0.21611 L0.30463 0.21611 L0.30861 0.21850 L0.30622 0.22010 L0.30861 0.22169 L0.30702 0.22249 L0.30622 0.22967 L0.30781 0.23206 L0.30622 0.23445 L0.30781 0.23684 L0.30622 0.23844 L0.30861 0.24482 L0.30702 0.25040 L0.30941 0.25120 L0.30861 0.25359 L0.31100 0.25678 L0.31100 0.26077 L0.30861 0.26156 L0.31021 0.26236 L0.30861 0.26954 L0.31579 0.26954 L0.31978 0.27352 L0.31898 0.28549 L0.32217 0.28708 L0.32137 0.30064 L0.32376 0.30144 L0.32376 0.30383 L0.32057 0.30622 L0.32456 0.30702 L0.32536 0.32536 L0.32775 0.32616 L0.32695 0.33174 L0.32935 0.33254 L0.33094 0.33652 L0.33014 0.34211 L0.33413 0.35008 L0.32616 0.35327 L0.32137 0.36045 L0.32217 0.39234 L0.32935 0.43062 L0.34290 0.45853 L0.35327 0.46651 L0.37002 0.46810 L0.37959 0.49362 L0.38278 0.53270 L0.38278 0.58772 L0.38118 0.59011 L0.37560 0.59011 L0.37081 0.59410 L0.34370 0.63078 L0.31978 0.65470 L0.07974 0.75199 L0.07416 0.75678 L0.06858 0.75758 L0.06061 0.76396 L0.05582 0.77033 L0.04864 0.78788 L0.01754 0.90989 L0.00159 0.99920 L0.99841 0.99920 L0.98644 0.93222 L0.96730 0.85167 L0.94817 0.77911 L0.93939 0.76156 L0.93381 0.75678 L0.92743 0.75518 L0.92344 0.75120 L0.81419 0.70654 L0.70175 0.66507 L0.67863 0.65470 L0.65869 0.63477 L0.64514 0.61802 L0.63317 0.59809 L0.62520 0.59011 L0.61962 0.59011 L0.61802 0.58772 L0.61483 0.57416 L0.61483 0.52313 L0.61722 0.49522 L0.62520 0.47209 L0.62679 0.47049 L0.63796 0.47049 L0.64912 0.46411 L0.65311 0.46013 L0.66587 0.43700 L0.67544 0.38995 L0.67544 0.36523 L0.67225 0.35726 L0.66268 0.35247 L0.66268 0.34848 L0.66507 0.34769 L0.66587 0.33652 L0.66746 0.33573 L0.66587 0.33254 L0.66746 0.33094 L0.66587 0.32935 L0.66906 0.32855 L0.66746 0.32695 L0.66906 0.31898 L0.67145 0.31818 L0.66986 0.31419 L0.67225 0.31260 L0.67225 0.30383 L0.67544 0.29665 L0.67544 0.29187 L0.67783 0.29107 L0.67624 0.28947 L0.67783 0.28708 L0.68182 0.28708 L0.67943 0.28150 L0.67943 0.27352 L0.68182 0.27113 L0.68182 0.26396 L0.67943 0.26077 L0.68182 0.25359 L0.67943 0.24801 L0.67863 0.23844 L0.67464 0.23764 L0.67624 0.23684 L0.67384 0.23365 L0.67464 0.23206 L0.67225 0.23126 L0.67783 0.22887 L0.69219 0.22887 L0.69219 0.22329 L0.69378 0.22249 L0.68979 0.21451 L0.68182 0.20574 L0.68341 0.20335 L0.68182 0.20096 L0.68262 0.19856 L0.68660 0.19697 L0.68262 0.19617 L0.68421 0.19298 L0.68182 0.19219 L0.67943 0.18581 L0.66826 0.18182 L0.66906 0.17863 L0.66587 0.17863 L0.66348 0.17305 L0.66108 0.17225 L0.66029 0.17065 L0.66268 0.16986 L0.66188 0.16667 L0.65470 0.15869 L0.65231 0.15391 L0.65391 0.15311 L0.64992 0.15152 L0.65231 0.14992 L0.64912 0.14992 L0.64434 0.14354 L0.63716 0.13796 L0.63317 0.13158 L0.62600 0.12998 L0.62998 0.12919Z"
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
