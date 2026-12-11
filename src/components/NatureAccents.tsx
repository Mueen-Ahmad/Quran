interface AccentProps {
  className?: string;
}

export function LeafSprig({ className = '' }: AccentProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 36"
      fill="none"
      className={`pointer-events-none hidden modern:block ${className}`}
    >
      <path
        d="M6 30C12 22 20 15 34 8"
        stroke="#2C5E31"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M17 19C14 11 19 4 28 4C28 12 23 19 17 19Z"
        fill="#66B253"
        stroke="#244F29"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M23 14C28 13 35 15 38 22C31 24 24 20 23 14Z"
        fill="#489342"
        stroke="#244F29"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 16L25 8.5"
        stroke="#C9F2A8"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WoodCornerPins() {
  return (
    <div aria-hidden="true" className="pointer-events-none hidden modern:block">
      <span className="absolute left-3 top-3 h-2.5 w-2.5 rounded-full border-2 border-[#4B2C13] bg-[#E7B56C]" />
      <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full border-2 border-[#4B2C13] bg-[#E7B56C]" />
      <span className="absolute bottom-3 left-3 h-2.5 w-2.5 rounded-full border-2 border-[#4B2C13] bg-[#E7B56C]" />
      <span className="absolute bottom-3 right-3 h-2.5 w-2.5 rounded-full border-2 border-[#4B2C13] bg-[#E7B56C]" />
    </div>
  );
}
