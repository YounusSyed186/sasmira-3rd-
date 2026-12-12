import pagesData from "./pagesData.json";

export type ExtractedPage = {
  slug: string;
  title: string;
  sourceUrl: string;
  text: string;
  images: string[];
  pdfs: string[];
};

const DATA = pagesData as Record<string, ExtractedPage>;

export function getExtractedPage(slug: string): ExtractedPage {
  return (
    DATA[slug] ?? {
      slug,
      title: slug,
      sourceUrl: "https://sasmira.org/",
      text: "",
      images: [],
      pdfs: [],
    }
  );
}

/**
 * Split long single-line extracted text into readable editorial paragraphs
 * without altering any factual wording.
 */
export function splitIntoParagraphs(text: string, maxSentencesPerPara = 3): string[] {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return [];
  const sentences = cleaned.split(/(?<=[.!?])\s+(?=[A-Z0-9])/);
  const paras: string[] = [];
  for (let i = 0; i < sentences.length; i += maxSentencesPerPara) {
    paras.push(sentences.slice(i, i + maxSentencesPerPara).join(" "));
  }
  return paras;
}
