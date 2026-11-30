import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Product } from '@/lib/products';
import { getInternalAffiliateLink, SPONSORED_REL } from '@/lib/affiliates';

interface ProductCardProps {
  product: Product;
  showBestFor?: boolean;
}

export function ProductCard({ product, showBestFor = true }: ProductCardProps) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-lg hover:-translate-y-0.5">
      <div className="relative h-44 bg-muted flex items-center justify-center overflow-hidden">
        <Image 
          src={product.image} 
          alt={product.imageAlt || product.name} 
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          className="object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute top-3 right-3 flex gap-1.5">
          {product.featured && (
            <span className="inline-flex items-center rounded-full border border-white/20 bg-black/70 px-2 py-0.5 text-xs font-medium text-white backdrop-blur">Featured</span>
          )}
          <span className="inline-flex items-center rounded-full bg-primary/90 px-2 py-0.5 text-xs font-medium text-primary-foreground backdrop-blur">{product.brand}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-semibold text-lg leading-tight tracking-tight">{product.name}</div>
              <p className="text-sm text-muted-foreground mt-0.5">{product.price}</p>
            </div>
          </div>

          {showBestFor && product.bestFor.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.bestFor.slice(0, 3).map((tag) => (
                <span key={tag} className="inline-flex items-center rounded-full border border-primary/20 px-2 py-0.5 text-[10px] font-normal">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground flex-1">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between pt-4 border-t gap-2">
          <div className="text-xs text-muted-foreground">
            Listing notes
          </div>
          <div className="flex gap-2">
            <Link 
              href={`/reviews/${product.slug}`}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted transition-all"
            >
              Read notes <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a 
              href={getInternalAffiliateLink(product.slug)} 
              target="_blank" 
              rel={SPONSORED_REL}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
            >
              {product.shopButtonLabel || 'Shop now'} <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
