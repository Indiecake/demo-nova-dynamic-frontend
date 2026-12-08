import type { ComponentType } from "react";
import { Cta } from "./Cta";
import { Features } from "./Features";
import { Hero } from "./Hero";
import { Pricing } from "./Pricing";
import { UnknownComponent } from "./UnknownComponent";

export type PageBlock = {
  type: string;
  props: Record<string, unknown>;
};

const registry = {
  hero: Hero,
  pricing: Pricing,
  features: Features,
  cta: Cta,
} as const;

type RegisteredType = keyof typeof registry;

export type PageBuilderProps = {
  blocks: PageBlock[];
};

export function PageBuilder({ blocks }: PageBuilderProps) {
  return (
    <main className="flex flex-col">
      {blocks.map((block, index) => {
        if (!(block.type in registry)) {
          return <UnknownComponent key={index} type={block.type} />;
        }

        const type = block.type as RegisteredType;
        const Component = registry[type] as ComponentType<Record<string, unknown>>;
        return <Component key={index} {...block.props} />;
      })}
    </main>
  );
}
