import React from "react";
import Image from "next/image";

interface LogoProps {
  variant?: "light" | "dark";
}

export function Logo({ variant = "dark" }: LogoProps) {
  if (variant === "light") {
    return (
      <span className="inline-flex items-center bg-white px-3 py-2 select-none">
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
    <span className="inline-flex items-center select-none">
      <Image
        src="/images/isange-logo.png"
        alt="Isange Hardware Ltd"
        width={770}
        height={534}
        priority
        className="h-10 sm:h-12 w-auto object-contain"
      />
    </span>
  );
}
