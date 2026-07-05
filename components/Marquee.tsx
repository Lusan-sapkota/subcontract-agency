type MarqueeProps = {
  children: React.ReactNode;
  speed?: "normal" | "slow";
  reverse?: boolean;
  className?: string;
};

export default function Marquee({
  children,
  speed = "normal",
  reverse = false,
  className = "",
}: MarqueeProps) {
  // Duplicate the children so the loop is seamless.
  return (
    <div className={`marquee-mask overflow-hidden ${className}`}>
      <div
        className={`marquee ${speed === "slow" ? "marquee-slow" : ""}`}
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
