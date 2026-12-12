import React from "react";

type SasmiraWordmarkProps = {
  tone?: "light" | "dark";
  className?: string;
  size?: "sm" | "md";
};

export function SasmiraWordmark({
  tone = "light",
  className = "",
  size = "md",
}: SasmiraWordmarkProps) {
  const heightClass = size === "sm" ? "h-7" : "h-8 lg:h-9";

  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src={
          tone === "light"
            ? "/assets/sasmira/branding/sasmira-wordmark-light.png"
            : "/assets/sasmira/branding/sasmira-logo-transparent.png"
        }
        alt="SASMIRA — Since 1950"
        className={`${heightClass} w-auto object-contain select-none`}
      />
    </span>
  );
}
