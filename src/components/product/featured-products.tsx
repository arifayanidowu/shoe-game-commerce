import { Wrapper } from "@/components/layout/wrapper";
import { getFeaturedProducts } from "@/lib/data/products";
import { ProductCard } from "./product-card";

export function FeaturedProducts() {
  const featuredProducts = getFeaturedProducts();

  return (
    <section className="bg-white">
      <Wrapper spacing="xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular and trending footwear. Quality meets style
            in every collection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              {...product}
              priority={index < 4} // Set priority for first 4 products (above-the-fold)
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/products"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            View All Products
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>
      </Wrapper>
    </section>
  );
}
