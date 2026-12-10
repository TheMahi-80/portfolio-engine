# `src/custom/`: client overrides (Zone 3)

Empty in the template. Use it only when a client wants something the engine
can't do through `client/site.config.ts` (content, theme or layout variants).

Template updates never touch this folder, so code here survives
`git merge template/main`. Do not delete `sections.ts`: the engine imports it.

## Add a new section

```tsx
// src/custom/awards.tsx
import type { SectionProps } from "@/core/lib/section-registry";
import { t } from "@/core/i18n/t";

export function Awards({ lang, sectionKey }: SectionProps) {
  return (
    <section id={sectionKey} className="py-16">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-3xl">{t({ en: "Awards", bn: "পুরস্কার" }, lang)}</h2>
      </div>
    </section>
  );
}
```

```ts
// src/custom/sections.ts
import type { CustomSections } from "@/core/lib/section-registry";
import { Awards } from "@/custom/awards";

export const customSections: CustomSections = {
  awards: { variants: { default: Awards }, placement: { after: "qualifications" } },
};
```

The section shows up after "qualifications". If the client config sets
`layout.sections`, add `"awards"` to that list instead.

## Replace a built-in section

Use the same key as the built-in section. It keeps its place in the page:

```ts
export const customSections: CustomSections = {
  hero: { variants: { default: MyHero } },
};
```

## Rules

- Style with the theme tokens (`bg-primary`, `text-primary-ink`,
  `rounded-card`, `shadow-card`, `font-heading`, ...) so the client's colors
  and style still apply.
- If the same request comes from a second client, it belongs in the engine
  instead: build it in the template as a new variant or section.
