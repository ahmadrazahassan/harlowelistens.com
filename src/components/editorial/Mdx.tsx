import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Callout } from './index';

/**
 * The MDX pipeline. Markdown in, styled editorial HTML out.
 * The component map is a closed allowlist: nothing arbitrary renders.
 */
const components = {
  a: ({ href = '', children }: { href?: string; children?: ReactNode }) => {
    if (href.startsWith('/')) return <Link href={href}>{children}</Link>;
    return (
      <a href={href} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    );
  },
  Callout,
  Figure: ({ caption, children }: { caption: string; children: ReactNode }) => (
    <figure className="my-8">
      {children}
      <figcaption>{caption}</figcaption>
    </figure>
  ),
  Stat: ({ label, value }: { label: string; value: string }) => (
    <span className="tabular font-medium text-ink-900">
      {value}
      <span className="ml-1 text-caption font-normal text-ink-500">{label}</span>
    </span>
  ),
};

export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [rehypeSlug],
          },
        }}
      />
    </div>
  );
}

/** Extracts h2 headings for the table of contents, without parsing MDX twice. */
export function extractHeadings(source: string): { id: string; text: string }[] {
  const out: { id: string; text: string }[] = [];
  const lines = source.split('\n');
  let inCode = false;
  for (const line of lines) {
    if (line.trimStart().startsWith('```')) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const match = /^##\s+(.+?)\s*$/.exec(line);
    if (!match?.[1]) continue;
    const text = match[1].replace(/[*_`]/g, '');
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
    out.push({ id, text });
  }
  return out;
}
