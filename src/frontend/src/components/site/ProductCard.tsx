import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.badge && (
          <Badge className="absolute top-3 right-3 bg-brand-accent text-white">
            {product.badge}
          </Badge>
        )}
      </div>
      <CardHeader>
        <CardTitle className="text-xl">{product.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{product.description}</p>
        <div className="space-y-2">
          {product.highlights.map((highlight, index) => (
            <div key={index} className="flex items-start gap-2">
              <Check className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
              <span className="text-sm">{highlight}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
