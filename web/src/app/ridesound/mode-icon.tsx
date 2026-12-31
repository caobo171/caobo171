import type { Mode } from "./modes";

const paths: Record<Mode["id"], React.ReactNode> = {
  motorbike: (
    <>
      <circle cx="5" cy="16.5" r="3.2" />
      <circle cx="19" cy="16.5" r="3.2" />
      <path d="M5 16.5l4-5.5h6l4 5.5M9 11l2.5 5.5h3L17 8h-3" />
    </>
  ),
  busyStreet: (
    <>
      <circle cx="14.5" cy="4.5" r="1.8" />
      <path d="M7 11l3.5-3 3.5 1.5-2.5 5 3.5 2.5-1 4.5M11.5 14.5L9.5 18H5.5M14 9.5l2 2.5h3" />
    </>
  ),
  busTrain: (
    <>
      <rect x="4.5" y="4" width="15" height="14" rx="2.5" />
      <path d="M4.5 12h15M7.5 18v2.5M16.5 18v2.5M8 15h.01M16 15h.01" />
    </>
  ),
  quietNight: <path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" />,
};

export function ModeIcon({ id }: { id: Mode["id"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[id]}
    </svg>
  );
}
