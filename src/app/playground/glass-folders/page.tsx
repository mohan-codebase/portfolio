import type { Metadata } from "next";

import GlassFolderCardsDemo from "@/components/glass-folder-cards-demo";

export const metadata: Metadata = {
  title: "Glass folders (playground)",
  robots: { index: false, follow: false },
};

/** A preview of the glass folder component. Reachable by link, kept out of search results. */
export default function GlassFoldersPlayground() {
  return (
    <main id="main">
      <GlassFolderCardsDemo />
    </main>
  );
}
