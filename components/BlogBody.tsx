import type { ReactNode } from 'react';
import Link from 'next/link';
import { SPONSORED_REL, withAmazonTag } from '@/lib/affiliates';
import { ListingNotesTable } from '@/components/ListingNotesTable';
import type { ListingTableId } from '@/lib/listing-tables';
import { listingTables } from '@/lib/listing-tables';
import { headingIdsInOrder, plainHeadingText } from '@/lib/article-nav';

export function renderInline(text: string) {
  const tokens = text.split(/(\*\*[\s\S]+?\*\*|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((token, index) => {
    if (!token) return null;

    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const label = link[1];
      const href = link[2];
      if (href.startsWith('/go/')) {
        return (
          <a key={index} href={href} target="_blank" rel={SPONSORED_REL} className="font-medium text-primary underline underline-offset-2">
            {label}
          </a>
        );
      }
      if (href.startsWith('/')) {
        return (
          <Link key={index} href={href} className="font-medium text-primary underline underline-offset-2">
            {label}
          </Link>
        );
      }
      const tagged = withAmazonTag(href);
      const rel = /amazon\.|[?&]tag=/.test(tagged) ? SPONSORED_REL : 'noopener noreferrer';
      return (
        <a key={index} href={tagged} target="_blank" rel={rel} className="font-medium text-primary underline underline-offset-2">
          {label}
        </a>
      );
    }

    const bold = token.match(/^\*\*([\s\S]+)\*\*$/);
    // Re-run inline rendering inside bold so nested links such as **Name and [ZzzTape](/reviews/zzztape)** render.
    if (bold) return <strong key={index}>{renderInline(bold[1])}</strong>;
    return <span key={index}>{token}</span>;
  });
}

type ListKind = 'ul' | 'ol';

const TABLE_SEPARATOR = /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/;

function isTableRow(line: string) {
  return line.startsWith('|') && line.length > 1;
}

/** Splits a markdown table row into cells, ignoring pipes inside [label](url) links. */
function splitTableRow(line: string) {
  let row = line.trim();
  if (row.startsWith('|')) row = row.slice(1);
  if (row.endsWith('|')) row = row.slice(0, -1);
  const cells: string[] = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < row.length; i++) {
    const ch = row[i];
    if (ch === '[') depth++;
    if (ch === ']' && depth > 0) depth--;
    if (ch === '\\' && row[i + 1] === '|') {
      current += '|';
      i++;
      continue;
    }
    if (ch === '|' && depth === 0) {
      cells.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}

function MarkdownTable({ header, rows }: { header: string[]; rows: string[][] }) {
  return (
    <div className="not-prose my-6">
      <ul className="space-y-3 md:hidden">
        {rows.map((row, r) => (
          <li key={r} className="rounded-xl border bg-card p-4">
            <p className="font-medium text-foreground">{renderInline(row[0] ?? '')}</p>
            <dl className="mt-2 space-y-2">
              {header.slice(1).map((label, c) => (
                <div key={c}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{renderInline(label)}</dt>
                  <dd className="mt-0.5 text-sm text-foreground">{renderInline(row[c + 1] ?? '')}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div
        role="region"
        aria-label="Table"
        className="hidden overflow-x-auto rounded-xl border focus-visible:outline-2 focus-visible:outline-primary md:block"
        tabIndex={0}
      >
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm leading-relaxed">
          <thead>
            <tr className="border-b bg-muted/40">
              {header.map((cell, i) => (
                <th key={i} scope="col" className="px-4 py-2.5 align-bottom font-semibold text-foreground">
                  {renderInline(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} className="border-b last:border-b-0 align-top even:bg-muted/15">
                {header.map((_, c) =>
                  c === 0 ? (
                    <th key={c} scope="row" className="px-4 py-3 text-left align-top font-medium text-foreground">
                      {renderInline(row[c] ?? '')}
                    </th>
                  ) : (
                    <td key={c} className="px-4 py-3 align-top text-muted-foreground">
                      {renderInline(row[c] ?? '')}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function BlogBody({ content }: { content: string }) {
  const blocks = content.trim().split(/\n\n+/);
  const headingIds = headingIdsInOrder(content);
  const headingIdsByBlock = blocks.map((block, blockIndex) => {
    const previousHeadings = blocks
      .slice(0, blockIndex)
      .reduce((count, previous) => count + previous.split('\n').filter((line) => {
        const trimmed = line.trim();
        return trimmed.startsWith('## ') || trimmed.startsWith('### ');
      }).length, 0);
    const blockHeadings = block.split('\n').filter((line) => {
      const trimmed = line.trim();
      return trimmed.startsWith('## ') || trimmed.startsWith('### ');
    }).length;
    return headingIds.slice(previousHeadings, previousHeadings + blockHeadings);
  });

  return (
    <div className="text-[15.5px] leading-relaxed text-foreground">
      {blocks.map((block, blockIndex) => {
        const lines = block.split('\n');
        const blockHeadingIds = headingIdsByBlock[blockIndex] ?? [];
        let blockHeadingIndex = 0;
        const nodes: ReactNode[] = [];
        let list: string[] = [];
        let listKind: ListKind | null = null;

        const flushList = () => {
          if (!listKind || list.length === 0) return;
          const items = list.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>);
          nodes.push(
            listKind === 'ul' ? (
              <ul key={`list-${nodes.length}`} className="my-4 list-disc space-y-1.5 pl-5">{items}</ul>
            ) : (
              <ol key={`list-${nodes.length}`} className="my-4 list-decimal space-y-1.5 pl-5">{items}</ol>
            )
          );
          list = [];
          listKind = null;
        };

        for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
          const line = lines[lineIndex].trim();
          if (!line) continue;

          // Markdown pipe table: header row, | --- | separator row, then body rows.
          const nextLine = (lines[lineIndex + 1] ?? '').trim();
          if (isTableRow(line) && TABLE_SEPARATOR.test(nextLine)) {
            flushList();
            const header = splitTableRow(line);
            const rows: string[][] = [];
            let j = lineIndex + 2;
            while (j < lines.length && isTableRow(lines[j].trim())) {
              rows.push(splitTableRow(lines[j].trim()));
              j++;
            }
            nodes.push(<MarkdownTable key={`mdtable-${nodes.length}`} header={header} rows={rows} />);
            lineIndex = j - 1;
            continue;
          }

          if (line.startsWith('### ')) {
            flushList();
            const headingId = blockHeadingIds[blockHeadingIndex] ?? plainHeadingText(line.slice(4));
            blockHeadingIndex += 1;
            nodes.push(
              <h3 key={`h-${nodes.length}`} id={headingId} className="scroll-mt-24 text-xl font-semibold tracking-tight mt-8 mb-2">
                {renderInline(line.slice(4))}
              </h3>
            );
            continue;
          }
          if (line.startsWith('## ')) {
            flushList();
            const headingId = blockHeadingIds[blockHeadingIndex] ?? plainHeadingText(line.slice(3));
            blockHeadingIndex += 1;
            nodes.push(
              <h2 key={`h-${nodes.length}`} id={headingId} className="scroll-mt-24 text-2xl font-semibold tracking-tight mt-10 mb-3">
                {renderInline(line.slice(3))}
              </h2>
            );
            continue;
          }
          if (line.startsWith('- ')) {
            if (listKind && listKind !== 'ul') flushList();
            listKind = 'ul';
            list.push(line.slice(2));
            continue;
          }
          const numbered = line.match(/^\d+\.\s+(.*)/);
          if (numbered) {
            if (listKind && listKind !== 'ol') flushList();
            listKind = 'ol';
            list.push(numbered[1]);
            continue;
          }

          const tableMark = line.match(/^\{\{listing-table:([a-z0-9-]+)\}\}$/);
          if (tableMark) {
            flushList();
            const tableId = tableMark[1];
            if (tableId in listingTables) {
              nodes.push(<ListingNotesTable key={`table-${nodes.length}`} id={tableId as ListingTableId} />);
            }
            continue;
          }

          flushList();
          nodes.push(
            <p key={`p-${nodes.length}`} className="my-4">
              {renderInline(line)}
            </p>
          );
        }

        flushList();
        return <div key={blockIndex}>{nodes}</div>;
      })}
    </div>
  );
}
