'use client';

import { useState, useMemo, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ProductCard } from '@/components/ProductCard';
import { mouthTapeProducts, bestForOptions } from '@/lib/products';
import { SafetyAlert } from '@/components/SafetyAlert';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';

type SortOption = 'listed' | 'price-low' | 'price-high';

function subscribeToSearch() {
  return () => {};
}

function readIncomingQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get('q') || params.get('search') || '';
}

function readServerQuery() {
  return '';
}

export default function MouthTapeHub() {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  // Read ?q= from the URL without useSearchParams(), which made the whole
  // comparison render client-side only and left the server HTML without cards.
  const incomingQuery = useSyncExternalStore(subscribeToSearch, readIncomingQuery, readServerQuery);
  const [searchOverride, setSearchOverride] = useState<string | null>(null);
  const searchQuery = searchOverride ?? incomingQuery;
  const [sortBy, setSortBy] = useState<SortOption>('listed');
  const [view, setView] = useState<'cards' | 'table'>('cards');

  // Filter + search + sort logic
  const filteredProducts = useMemo(() => {
    let result = [...mouthTapeProducts];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.bestFor.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    // Best For filters
    if (selectedFilters.length > 0) {
      result = result.filter((p) =>
        selectedFilters.every((filter) => p.bestFor.includes(filter))
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.priceValue - b.priceValue);
        break;
      case 'price-high':
        result.sort((a, b) => b.priceValue - a.priceValue);
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, selectedFilters, sortBy]);

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
  };

  const clearFilters = () => {
    setSelectedFilters([]);
    setSearchOverride('');
  };

  return (
    <div className="bg-background">
      <div className="container py-8">
        <AffiliateDisclosure />
        <div className="mt-4">
          <SafetyAlert />
        </div>

        {/* FILTERS + CONTROLS */}
        <div className="mt-8 mb-6 flex flex-col lg:flex-row gap-4 lg:items-end">
          <div className="flex-1">
            <div className="text-xs font-medium uppercase tracking-widest mb-2 text-muted-foreground">FILTER BY BEST FOR (side sleepers, beards, CPAP, sensitive skin, value)</div>
            <div className="flex flex-wrap gap-2">
              {bestForOptions.slice(0, 8).map((option) => {
                const active = selectedFilters.includes(option);
                return (
                  <button
                    key={option}
                    onClick={() => toggleFilter(option)}
                    className={`filter-chip text-sm ${active ? 'active' : 'hover:bg-muted'}`}
                  >
                    {option}
                    {active && <span className="ml-1.5 text-xs opacity-70">×</span>}
                  </button>
                );
              })}
              {selectedFilters.length > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs h-9">
                  Clear all
                </Button>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 lg:items-center">
            <div>
              <label htmlFor="mouth-tape-search" className="block text-xs font-medium uppercase tracking-widest mb-1.5 text-muted-foreground">SEARCH</label>
              <Input
                id="mouth-tape-search"
                placeholder="Search name or benefit..."
                value={searchQuery}
                onChange={(e) => setSearchOverride(e.target.value)}
                className="w-full sm:w-64 h-10"
              />
            </div>

            <div>
              <label htmlFor="mouth-tape-sort" className="block text-xs font-medium uppercase tracking-widest mb-1.5 text-muted-foreground">SORT</label>
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                <SelectTrigger id="mouth-tape-sort" aria-label="Sort mouth tape listings" className="w-full sm:w-48 h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="listed">As listed</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-1 pt-6 sm:pt-0">
              <Button variant={view === 'cards' ? 'default' : 'outline'} size="sm" onClick={() => setView('cards')}>
                Cards
              </Button>
              <Button variant={view === 'table' ? 'default' : 'outline'} size="sm" onClick={() => setView('table')}>
                Table
              </Button>
            </div>
          </div>
        </div>

        {/* RESULTS COUNT + ADSENSE */}
        <div className="flex items-center justify-between mb-4 text-sm">
          <div className="text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filteredProducts.length}</span> of {mouthTapeProducts.length} products
            {selectedFilters.length > 0 && ` • ${selectedFilters.join(', ')}`}
          </div>
          <button
            type="button"
            className="text-primary hidden md:block"
            onClick={() => {
              setView('table');
              requestAnimationFrame(() => document.getElementById('table')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
            }}
          >
            Jump to full comparison table ↓
          </button>
        </div>

        {/* CARDS VIEW */}
        {view === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)
            ) : (
              <div className="col-span-full py-12 text-center text-muted-foreground">No products match your filters. <button onClick={clearFilters} className="underline">Clear filters</button></div>
            )}
          </div>
        )}

        {/* TABLE VIEW — THE MONEY TABLE */}
        {view === 'table' && (
          <div id="table" className="overflow-x-auto rounded-xl border bg-card">
            <table className="comparison-table w-full min-w-[920px]">
              <thead>
                <tr>
                  <th className="text-left w-56">Product</th>
                  <th>Price</th>
                  <th className="text-left">Best For</th>
                  <th className="text-left">Key Pros</th>
                  <th className="text-left">Key Cons</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-muted/40 transition-colors">
                    <td>
                      <div className="font-medium leading-tight">{p.name}</div>
                      <div className="text-xs text-muted-foreground">{p.brand}</div>
                    </td>
                    <td className="font-medium tabular-nums">{p.price}</td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {p.bestFor.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-[10px] py-px">{tag}</Badge>
                        ))}
                      </div>
                    </td>
                    <td>
                      <ul className="text-xs space-y-px text-muted-foreground max-w-[210px]">
                        {p.pros.slice(0, 2).map((pro, idx) => <li key={idx}>• {pro}</li>)}
                      </ul>
                    </td>
                    <td>
                      <ul className="text-xs space-y-px text-muted-foreground max-w-[200px]">
                        {p.cons.slice(0, 2).map((con, idx) => <li key={idx}>• {con}</li>)}
                      </ul>
                    </td>
                    <td className="text-right pr-4">
                      <Link 
                        href={`/reviews/${p.slug}`} 
                        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border bg-background px-3 py-1 text-xs font-medium hover:bg-muted"
                      >
                        Listing note
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* BOTTOM CTA + AD */}
        <div className="mt-10 max-w-xl">
          <div className="rounded-2xl border bg-card p-7">
            <h3 className="font-semibold text-xl tracking-tight">Still not sure which to try?</h3>
            <p className="text-muted-foreground mt-1.5">The quiz matches listing tags such as beard, side sleeper, or sensitive skin. It is not a test result.</p>
            <Link href="/quiz" prefetch={false} className={cn(buttonVariants(), 'mt-4')}>
              Take the Sleep Quiz →
            </Link>
          </div>
        </div>

        <div className="mt-10 text-xs text-center text-muted-foreground max-w-prose mx-auto">
          Mouth taping is not risk-free. Read the safety notes on each product page.
          If you have a breathing or sleep disorder, speak with a doctor first.
        </div>
      </div>
    </div>
  );
}
