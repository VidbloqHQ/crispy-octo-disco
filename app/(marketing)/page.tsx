import { highlightAllSnippets } from "@/lib/highlight";
import { Hero } from "@/components/marketing/hero";
import { Positioning } from "@/components/marketing/positioning";
import { BuildExamples } from "@/components/marketing/build-examples";
import { Primitives } from "@/components/marketing/primitives";
import { AgentsStage } from "@/components/marketing/agents-stage";
import { DevWalkthrough } from "@/components/marketing/dev-walkthrough";
import { Trust } from "@/components/marketing/trust";
import { FinalCTA } from "@/components/marketing/final-cta";

export default async function HomePage() {
  // Highlight every code snippet at build time. Single async pass; cached.
  const snippets = await highlightAllSnippets();

  return (
    <>
      <Hero />
      <Positioning />
      <BuildExamples snippets={snippets} />
      <Primitives snippets={snippets} />
      <AgentsStage snippets={snippets} />
      <DevWalkthrough snippets={snippets} />
      <Trust />
      <FinalCTA />
    </>
  );
}
