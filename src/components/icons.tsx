import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "square",
  "aria-hidden": true,
  focusable: false,
} as const;

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M8 2.5v11M3.5 9L8 13.5 12.5 9" />
    </svg>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M8 13.5v-11M3.5 7L8 2.5 12.5 7" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M2.5 8h11M9 3.5L13.5 8 9 12.5" />
    </svg>
  );
}

export function Copy(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5.5 5.5h8v8h-8z" />
      <path d="M10.5 3V2.5h-8v8H3" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 8.5l3 3 7-7" />
    </svg>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M13.5 8h-11M7 3.5L2.5 8 7 12.5" />
    </svg>
  );
}

export function Play(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" stroke="none" {...props}>
      <path d="M4 2.1a.7.7 0 0 1 1.06-.6l9 5.9a.72.72 0 0 1 0 1.2l-9 5.9A.7.7 0 0 1 4 13.9z" />
    </svg>
  );
}

export function Pause(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" stroke="none" {...props}>
      <rect x="3" y="2" width="3.5" height="12" rx=".8" />
      <rect x="9.5" y="2" width="3.5" height="12" rx=".8" />
    </svg>
  );
}

export function Skip(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" stroke="none" {...props}>
      <path d="M2.5 3a.5.5 0 0 1 .77-.42l7.6 5a.5.5 0 0 1 0 .84l-7.6 5A.5.5 0 0 1 2.5 13z" />
      <rect x="11.5" y="2.5" width="2" height="11" rx=".6" />
    </svg>
  );
}

export function Expand(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.5} {...props}>
      <path d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4" />
    </svg>
  );
}

export function Minimize(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.5} {...props}>
      <path d="M6 2v4H2m12 0h-4V2m0 12v-4h4M2 10h4v4" />
    </svg>
  );
}
