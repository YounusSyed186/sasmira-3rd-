export const motionTokens = {
  fast: 0.2,
  standard: 0.35,
  reveal: 0.75,
  editorial: 0.9,
  cinematic: 1.2,

  textStagger: 0.11,
  imageStagger: 0.14,

  entranceOffset: 18,
  imageEntranceScale: 1.025,

  pointerDamping: 0.075,
  scrollScrub: 0.8,

  easeStandard: "power2.out",
  easeEditorial: "power3.out",
  easeScroll: "none",
} as const;
