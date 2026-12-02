/** Prefix public-folder paths with the deploy base path (needed for GitHub Pages sub-path deploys). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
