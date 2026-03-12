export default function Logo({
  size = "default",
  light = false,
}: {
  size?: "default" | "large" | "small";
  light?: boolean;
}) {
  const dimensions = {
    small: { w: 28, h: 28, text: "text-lg" },
    default: { w: 32, h: 32, text: "text-[1.375rem]" },
    large: { w: 40, h: 40, text: "text-2xl" },
  }[size];

  const color = light ? "text-white" : "text-ink";

  return (
    <span className={`inline-flex items-center gap-2.5 ${color}`}>
      <LogoIcon width={dimensions.w} height={dimensions.h} />
      <span className={`font-serif italic ${dimensions.text} tracking-tight`}>
        brandfluenz
      </span>
    </span>
  );
}

export function LogoIcon({
  width = 40,
  height = 40,
}: {
  width?: number;
  height?: number;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#FF5C35" />
      {/* Bf text */}
      <text
        x="17"
        y="21"
        dominantBaseline="central"
        textAnchor="middle"
        fill="white"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontStyle="italic"
        fontWeight="400"
        fontSize="22"
        letterSpacing="-1"
      >
        Bf
      </text>
      {/* Small megaphone at the f crossbar position */}
      <g transform="translate(25.5, 16) scale(0.42)" fill="white" opacity="0.9">
        <path d="M0 9v-4h2.5l5-4v12l-5-4H0z" />
        <path d="M9.5 3.5a4 4 0 010 7" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M12 1a7 7 0 010 12" stroke="white" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
