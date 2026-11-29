export function BrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="18" cy="18" r="16" stroke="#0F2347" strokeWidth="2.2" />
      <circle cx="18" cy="18" r="11" stroke="#D96B12" strokeWidth="1.5" strokeDasharray="2.5 2.5" />
      <circle cx="18" cy="18" r="3.2" fill="#0F2347" />
      <path
        d="M18 3V8M18 28V33M3 18H8M28 18H33M7.4 7.4L11 11M25 25L28.6 28.6M28.6 7.4L25 11M11 25L7.4 28.6"
        stroke="#0F2347"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
