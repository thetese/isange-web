import React from "react";
import Image from "next/image";

interface LogoProps {
  variant?: "light" | "dark";
}

export function Logo({ variant = "dark" }: LogoProps) {
  if (variant === "light") {
    return (
      <span className="inline-flex select-none items-center rounded-2xl bg-white px-4 py-2.5 shadow-soft">
        <Image
          src="/images/isange-logo.png"
          alt="Isange Hardware Ltd"
          width={770}
          height={534}
          className="h-12 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex select-none items-center">
      <Image
        src="/images/isange-logo.png"
        alt="Isange Hardware Ltd"
        width={770}
        height={534}
        priority
        className="h-10 w-auto object-contain mix-blend-multiply sm:h-12"
      />
    </span>
  );
}
