import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Wrapper } from "./wrapper";

const categories = [
  {
    name: "Running",
    description: "Performance footwear for athletes",
    image: "🏃‍♂️",
    href: "/products?category=running",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Casual",
    description: "Everyday comfort and style",
    image: "👟",
    href: "/products?category=casual",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Formal",
    description: "Elegant shoes for special occasions",
    image: "👞",
    href: "/products?category=formal",
    color: "from-purple-500 to-violet-500",
  },
  {
    name: "Sports",
    description: "Specialized athletic footwear",
    image: "⚽",
    href: "/products?category=sports",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Boots",
    description: "Durable footwear for all seasons",
    image: "🥾",
    href: "/products?category=boots",
    color: "from-amber-500 to-yellow-500",
  },
  {
    name: "Sandals",
    description: "Light and breathable summer wear",
    image: "🩴",
    href: "/products?category=sandals",
    color: "from-pink-500 to-rose-500",
  },
];

export function Categories() {
  return (
    <section className="bg-slate-50">
      <Wrapper spacing="xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find the perfect footwear for every occasion and lifestyle
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={category.href}>
              <Card className="group cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="text-center space-y-4">
                    <div
                      className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center text-4xl group-hover:scale-110 transition-transform`}
                    >
                      {category.image}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Wrapper>
    </section>
  );
}
