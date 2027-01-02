import Link from 'next/link';
import Image from 'next/image';
import { Award, Sparkles, Heart, Zap, Shield } from 'lucide-react';
import { Product } from '@/lib/products';
import { Badge } from '@/components/ui/badge';

interface QuickPick {
  product: Product;
  badge: string;
  badgeIcon: React.ReactNode;
  highlight: string;
}

interface QuickPicksTableProps {
  picks: QuickPick[];
  title?: string;
  subtitle?: string;
}

export function QuickPicksTable({ picks, title = "Our Top Picks for 2027", subtitle }: QuickPicksTableProps) {
  return (
    <div className="rounded-2xl border bg-card overflow-hidden">
      {(title || subtitle) && (
        <div className="bg-muted/40 px-5 py-4 border-b">
          {title && <h2 className="text-xl font-semibold tracking-tight">{title}</h2>}
          {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
        </div>
      )}
      
      <div className="divide-y">
        {picks.map(({ product, badge, badgeIcon, highlight }) => (
          <div key={product.id} className="flex flex-col sm:flex-row gap-4 p-4 sm:p-5 hover:bg-muted/30 transition-colors">
            <div className="flex items-start gap-4 flex-1 min-w-0">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-muted">
                <Image
                  src={product.image}
                  alt={product.imageAlt || product.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <Badge variant="default" className="gap-1 text-[10px] font-semibold uppercase tracking-wider">
                    {badgeIcon}
                    {badge}
                  </Badge>
                </div>
                
                <Link href={`/reviews/${product.slug}`} className="group">
                  <h3 className="font-semibold text-base leading-tight group-hover:text-primary transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                </Link>
                
                <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                  {highlight}
                </p>
                
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {product.bestFor.slice(0, 3).map((tag) => (
                    <span key={tag} className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 sm:gap-3 sm:min-w-[140px]">
              <div className="text-right">
                <div className="font-semibold tabular-nums text-sm sm:text-base">{product.price}</div>
                <div className="text-[10px] text-muted-foreground">Listing notes</div>
              </div>
              <Link
                href={`/reviews/${product.slug}`}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors whitespace-nowrap"
              >
                View notes
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const pickIcons = {
  topPick: <Award className="h-3 w-3" />,
  bestValue: <Sparkles className="h-3 w-3" />,
  listedForComfort: <Heart className="h-3 w-3" />,
  bestFor: <Zap className="h-3 w-3" />,
  safest: <Shield className="h-3 w-3" />,
};
