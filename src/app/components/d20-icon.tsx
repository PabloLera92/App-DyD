interface D20IconProps {
  className?: string;
}

export function D20Icon({ className = "h-6 w-6" }: D20IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
      <path d="M12 2v5" />
      <path d="M12 12v5" />
      <path d="M12 17v5" />
    </svg>
  );
}
