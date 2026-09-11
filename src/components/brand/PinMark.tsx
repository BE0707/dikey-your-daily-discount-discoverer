interface PinMarkProps {
  className?: string;
  /** Inside of the pin */
  fill?: string;
  /** Pin outline */
  stroke?: string;
  /** The % glyph */
  glyph?: string;
  /** Hide the small ground ring under the tip */
  ringless?: boolean;
  title?: string;
}

/** The diKey location-pin-with-% mark, drawn as vector (same geometry as /favicon.svg). */
const PinMark = ({
  className,
  fill = "#fff",
  stroke = "hsl(var(--primary))",
  glyph = "#111",
  ringless = false,
  title,
}: PinMarkProps) => (
  <svg
    viewBox="0 0 64 64"
    className={className}
    role={title ? "img" : undefined}
    aria-hidden={title ? undefined : true}
    aria-label={title}
  >
    <path
      d="M32 55C28.3 48.8 13.5 40.4 13.5 24.5a18.5 18.5 0 0 1 37 0C50.5 40.4 35.7 48.8 32 55Z"
      fill={fill}
      stroke={stroke}
      strokeWidth="3.9"
      strokeLinejoin="round"
    />
    {!ringless && <ellipse cx="32" cy="58.6" rx="7.5" ry="2.1" fill="none" stroke={stroke} strokeWidth="1.6" />}
    <g fill={glyph} transform="translate(32 24.3) scale(1.12) translate(-32 -24.5)">
      <g transform="skewX(-12) translate(5.4 0)">
        <path d="M25.3 13.2c3 0 4.9 2.5 4.9 5.9s-1.9 5.9-4.9 5.9-4.9-2.5-4.9-5.9 1.9-5.9 4.9-5.9Zm0 3.4c-.9 0-1.4 1-1.4 2.5s.5 2.5 1.4 2.5 1.4-1 1.4-2.5-.5-2.5-1.4-2.5Z" />
        <path d="M38.7 24c3 0 4.9 2.5 4.9 5.9s-1.9 5.9-4.9 5.9-4.9-2.5-4.9-5.9 1.9-5.9 4.9-5.9Zm0 3.4c-.9 0-1.4 1-1.4 2.5s.5 2.5 1.4 2.5 1.4-1 1.4-2.5-.5-2.5-1.4-2.5Z" />
        <path d="M36.6 12.6h3.8L27.4 36.4h-3.8Z" />
      </g>
    </g>
  </svg>
);

export default PinMark;
