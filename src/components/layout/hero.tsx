import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Wrapper } from "./wrapper";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
      <Wrapper spacing="xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              New Collection Available
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
              Step into <span className="text-primary">Style</span>
              <br />
              and Comfort
            </h1>

            <p className="text-xl text-muted-foreground max-w-lg">
              Discover our curated collection of premium footwear. From casual
              sneakers to elegant formal shoes, we have the perfect pair for
              every occasion.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="/products">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button variant="outline" size="lg" asChild>
                <Link href="/new-arrivals">View New Arrivals</Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 text-sm text-muted-foreground">
              <div>
                <div className="font-semibold text-foreground">10K+</div>
                <div>Happy Customers</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">500+</div>
                <div>Product Varieties</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">24/7</div>
                <div>Customer Support</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent rounded-2xl"></div>
              <div className="relative z-10 h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-8xl">👟</span>
                  </div>
                  <p className="text-lg font-medium text-primary">
                    Premium Footwear Collection
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Wrapper>

      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
    </section>
  );
}
