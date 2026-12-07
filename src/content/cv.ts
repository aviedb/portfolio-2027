/**
 * The CV file. Shared by the sidebar button and next.config.ts, which serves it
 * with `Content-Disposition: attachment` so every browser downloads it instead of
 * opening a PDF viewer. Replace public/cv.pdf to update CV.
 */
export const cv = {
  /** Path of the file in /public. */
  href: "/cv.pdf",
  /** Name the downloaded file is saved as. */
  fileName: "Avied-Bachmid-CV.pdf",
  label: "Download CV",
};
