import type { Author } from "@/lib/authors";

export interface EditorDraft {
  title: string;
  slug: string;
  slugManuallyEdited: boolean;
  date: string;
  author: string;
  customAuthor: Author | null;
  tags: string[];
  content: string;
}

export type ComponentModalType =
  | "callout"
  | "accordion"
  | "metric"
  | "tabs"
  | "feature"
  | "team"
  | "testimonial"
  | "countdown"
  | "pg"
  | "box"
  | "image"
  | "code"
  | "link"
  | "table";

export const STORAGE_KEY = "myuvce-mdx-editor-draft-v1";

export function toKebabSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

export function isValidIsoDate(dateStr: string): boolean {
  if (!dateStr.trim()) return false;
  const isoPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/;
  if (!isoPattern.test(dateStr.trim())) return false;
  const parsed = Date.parse(dateStr);
  return !Number.isNaN(parsed);
}

export function escapeYamlString(val: string): string {
  return val.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

export function escapeJsxAttr(val: string): string {
  return val.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r?\n/g, " ");
}

export function buildMdxOutput(draft: EditorDraft): string {
  const safeTitle = escapeYamlString(draft.title.trim() || "Untitled Article");
  const safeDate = draft.date.trim() || new Date().toISOString();
  const safeAuthor = escapeYamlString(draft.author.trim() || "MyUVCE Team");
  const tagsList = draft.tags
    .map((t) => `"${escapeYamlString(t.trim())}"`)
    .join(", ");

  return `---
title: "${safeTitle}"
date: "${safeDate}"
author: "${safeAuthor}"
tags: [${tagsList}]
---

${draft.content.trimStart()}`;
}

export const DEFAULT_BODY = `Welcome to the **MyUVCE Visual MDX Editor**! Write standard Markdown or insert rich MyUVCE components from the toolbar above.

<Callout type="tip" title="Quick Tip">
  Use **Ctrl+B** for bold, **Ctrl+I** for italics, or open **Insert Component** to add Callouts, Metric Cards, Tabs, Accordions, and more without memorizing JSX.
</Callout>

## Why Write for MyUVCE?

Every guide, placement experience, and campus breakdown helps fellow UVCEians navigate K.R. Circle and J.B. Campus better.

<MetricCardGroup>
  <MetricCard title="Founded" value="1917" description="One of India's oldest engineering colleges" />
  <MetricCard title="Format" value="MDX" description="Markdown + React UI components" trend="Live Preview" />
  <MetricCard title="Read Time" value="3 min" description="Crisp, actionable student guides" />
</MetricCardGroup>

### Next Steps

1. Fill in your article **Title**, **Tags**, and **Author** above.
2. Draft your content on the left and inspect the **Live Preview** on the right.
3. Click **Copy MDX** or **Download** and open **Submit on GitHub** to create a Pull Request.
`;
