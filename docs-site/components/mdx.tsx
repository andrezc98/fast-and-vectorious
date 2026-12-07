import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { ComponentProps, ReactNode } from 'react';
import type { MDXComponents } from 'mdx/types';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';

const Img = defaultMdxComponents.img;

// Markdown images get a visible caption from their alt text; spans, because the image sits inside a <p>
function Figure(props: ComponentProps<typeof Img>) {
  return (
    <span className="fv-figure">
      <Img {...props} />
      {props.alt && <span className="fv-caption" aria-hidden="true">{props.alt}</span>}
    </span>
  );
}

// One-sentence takeaway under a result
function Finding({ children }: { children: ReactNode }) {
  return <div className="fv-finding">{children}</div>;
}

// "Fuente: ..." lines, set small so the numbers stay in front
function SourceNote({ children }: { children: ReactNode }) {
  return <div className="fv-source">{children}</div>;
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    img: Figure,
    Finding,
    SourceNote,
    Accordion,
    Accordions,
    Step,
    Steps,
    Tab,
    Tabs,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
