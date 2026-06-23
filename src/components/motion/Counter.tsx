"use client";

import CountUp from "react-countup";

/** Animated number that counts up when scrolled into view. */
export function Counter({
  value,
  prefix,
  suffix,
  decimals = 0,
  duration = 2.2,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <CountUp
      end={value}
      duration={duration}
      decimals={decimals}
      prefix={prefix}
      suffix={suffix}
      separator=","
      enableScrollSpy
      scrollSpyOnce
      className={className}
    />
  );
}
