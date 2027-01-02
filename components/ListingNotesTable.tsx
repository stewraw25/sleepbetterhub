import Link from 'next/link';
import { SPONSORED_REL, withAmazonTag } from '@/lib/affiliates';
import { listingTables, type ListingTableId } from '@/lib/listing-tables';
import { whiteNoiseListingTable } from '@/lib/white-noise-refresh';
import { cn } from '@/lib/utils';

export function ListingNotesTable({
  id,
  className,
}: {
  id: ListingTableId;
  className?: string;
}) {
  const table = id === 'white-noise' ? whiteNoiseListingTable : listingTables[id];

  const rows = table.rows.map((row) => {
    const href = withAmazonTag(row.href);
    const isInternal = href.startsWith('/');
    const isAmazon = /amazon\.|[?&]tag=/.test(href);
    const link = isInternal ? (
      <Link href={href} className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-2">
        {row.name}
      </Link>
    ) : (
      <a
        href={href}
        target="_blank"
        rel={isAmazon ? SPONSORED_REL : 'noopener noreferrer'}
        className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-2"
      >
        {row.name}
      </a>
    );
    return { row, link };
  });

  return (
    <div className={cn('not-prose my-6', className)}>
      <p className="mb-3 text-sm text-muted-foreground md:hidden">
        {table.caption}. Buy-box prices are Amazon UK figures from {table.checkedOn}, when each
        page said the item was in stock. Prices will change. This site has not tested these
        products and does not publish a rating.
      </p>
      <ul className="space-y-3 md:hidden">
        {rows.map(({ row, link }) => (
          <li key={row.name} className="rounded-xl border bg-card p-4">
            <p>{link}</p>
            <p className="mt-1 text-sm">
              {row.price}
              {row.was ? <span className="block text-xs text-muted-foreground">List price {row.was}</span> : null}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{row.note}</p>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto rounded-xl border md:block">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <caption className="bg-muted/40 px-4 py-3 text-left text-sm text-muted-foreground">
            {table.caption}. Buy-box prices are Amazon UK figures from {table.checkedOn}, when each
            page said the item was in stock. Prices will change. This site has not tested these
            products and does not publish a rating.
          </caption>
          <thead>
            <tr className="border-b bg-muted/20">
              <th scope="col" className="px-4 py-2.5 font-semibold">
                Listing
              </th>
              <th scope="col" className="px-4 py-2.5 font-semibold whitespace-nowrap">
                Buy box that day
              </th>
              <th scope="col" className="px-4 py-2.5 font-semibold">
                What the listing said
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ row, link }) => (
              <tr key={row.name} className="border-b last:border-b-0 align-top">
                <th scope="row" className="px-4 py-3 font-medium">
                  {link}
                </th>
                <td className="px-4 py-3 whitespace-nowrap">
                  {row.price}
                  {row.was ? <span className="block text-xs text-muted-foreground">List price {row.was}</span> : null}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
