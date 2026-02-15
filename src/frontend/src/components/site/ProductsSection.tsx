import Section from './Section';
import ProductCard from './ProductCard';
import { products } from '@/data/products';

export default function ProductsSection() {
  return (
    <Section
      id="products"
      title="Our Products"
      subtitle="Discover our range of premium vegetable and fruit powders, each carefully crafted to deliver maximum nutrition and flavor."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Section>
  );
}
