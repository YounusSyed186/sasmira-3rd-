import React from "react";

type TornPaperDividerProps = {
  variant: "a" | "b" | "c" | "d" | "e" | "f" | "g";
  foregroundColor: string;
  position?: "top" | "bottom";
  height?: number;
  className?: string;
  textureUrl?: string;
  flipX?: boolean;
};

/**
 * 7 distinct, organic, asymmetric torn-paper edge profiles.
 * Coordinates are in a 1440 x 90 viewBox where y=0 is the torn edge
 * and y=90 is the solid continuous body of the paper surface.
 */
const TORN_PATHS: Record<TornPaperDividerProps["variant"], string> = {
  // Profile A: Hero -> Institution (wide, shallow irregular ivory tear)
  a: "M0,48 L36,42 L74,51 L118,39 L164,45 L208,33 L254,41 L306,29 L352,38 L404,26 L456,35 L512,24 L564,34 L622,42 L674,31 L728,44 L782,36 L836,47 L892,38 L948,29 L1004,39 L1056,28 L1112,37 L1168,26 L1224,35 L1278,24 L1334,33 L1388,27 L1440,34 L1440,90 L0,90 Z",
  // Profile B: Institution -> Research (natural forest emerging beneath ivory)
  b: "M0,32 L48,40 L94,28 L142,37 L194,49 L246,36 L298,46 L354,32 L408,43 L462,28 L518,39 L576,48 L632,35 L688,45 L744,30 L798,41 L856,51 L912,38 L968,46 L1026,33 L1084,42 L1142,29 L1198,38 L1254,27 L1312,39 L1368,31 L1440,40 L1440,90 L0,90 Z",
  // Profile C: Research -> Testing (asymmetric edge revealing lab photo below)
  c: "M0,54 L52,44 L106,52 L162,38 L218,46 L272,30 L328,39 L384,26 L442,35 L498,23 L554,33 L610,27 L668,41 L724,32 L780,45 L838,36 L894,49 L952,38 L1008,47 L1066,34 L1122,43 L1178,29 L1236,37 L1292,25 L1348,34 L1396,28 L1440,36 L1440,90 L0,90 Z",
  // Profile D: Testing -> Heritage (earth-brown paper revealed beneath ivory)
  d: "M0,36 L44,27 L92,39 L144,29 L196,42 L248,31 L304,44 L358,33 L414,25 L470,37 L526,28 L582,40 L638,31 L696,43 L752,34 L808,24 L864,36 L922,27 L978,39 L1034,30 L1090,42 L1148,33 L1204,25 L1260,37 L1318,28 L1374,39 L1440,31 L1440,90 L0,90 Z",
  // Profile E: Heritage -> Leadership (soft ivory edge with fine asymmetry)
  e: "M0,44 L58,35 L114,43 L172,31 L228,40 L286,28 L344,38 L402,46 L460,34 L518,42 L574,29 L632,39 L690,48 L748,36 L804,44 L862,32 L920,41 L978,29 L1036,38 L1094,27 L1152,37 L1210,45 L1268,33 L1326,41 L1384,30 L1440,38 L1440,90 L0,90 Z",
  // Profile F: Education -> Impact (restrained, shallow material boundary)
  f: "M0,42 L68,37 L136,44 L204,36 L274,41 L344,34 L414,40 L484,35 L554,42 L624,36 L694,41 L764,34 L834,39 L904,35 L974,41 L1044,36 L1114,42 L1184,35 L1254,40 L1324,34 L1392,39 L1440,36 L1440,90 L0,90 Z",
  // Profile G: Impact -> Collaboration (organic boundary into forest-green woven fabric)
  g: "M0,34 L56,43 L112,32 L168,41 L226,50 L284,37 L342,46 L400,33 L458,42 L516,29 L574,39 L632,48 L690,36 L748,45 L806,31 L864,41 L922,49 L980,37 L1038,45 L1096,32 L1154,41 L1212,28 L1270,38 L1328,29 L1386,39 L1440,33 L1440,90 L0,90 Z",
};

export function TornPaperDivider({
  variant,
  foregroundColor,
  position = "top",
  height = 72,
  className = "",
  textureUrl,
  flipX = false,
}: TornPaperDividerProps) {
  const path = TORN_PATHS[variant];
  const maskId = `torn-mask-${variant}-${position}`;
  const isBottom = position === "bottom";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden h-[40px] md:h-[74px] ${className}`}
      style={{
        maxHeight: `${height}px`,
        transform: [
          isBottom ? "scaleY(-1)" : "",
          flipX ? "scaleX(-1)" : "",
        ]
          .filter(Boolean)
          .join(" ") || undefined,
        filter: "drop-shadow(0px -4px 8px rgba(15, 16, 12, 0.22))",
      }}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <defs>
          <clipPath id={maskId}>
            <path d={path} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${maskId})`}>
          <rect x="0" y="0" width="1440" height="90" fill={foregroundColor} />
          {textureUrl && (
            <image
              href={textureUrl}
              x="0"
              y="0"
              width="1440"
              height="90"
              preserveAspectRatio="xMidYMid slice"
              opacity="0.24"
            />
          )}
        </g>
        {/* Subtle deckle-edge highlight along the torn rim */}
        <path
          d={path.replace(/ L1440,90 L0,90 Z$/, "")}
          fill="none"
          stroke="rgba(255, 252, 245, 0.22)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
