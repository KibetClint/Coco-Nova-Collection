import { useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { watches, perfumes } from "@/data/products";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ShopPage = () => {
  const loc = useLocation();
  const isWatches = loc.pathname === "/watches" || loc.pathname === "/new-arrivals";
  const isPerfumes = loc.pathname === "/perfumes";

  const items = isWatches ? watches : perfumes;
  const [sortBy, setSortBy] = useState("featured");
  const [filterCategory, setFilterCategory] = useState("all");

  const watchCategories = ["all", "Luxury Watches", "Formal Watches", "Minimalist Watches", "Sports Watches"];
  const perfumeCategories = ["all", "Luxury Fragrances", "Bold Evening Fragrances", "Daily Fresh Scents", "Signature Scents"];
  const categories = isWatches ? watchCategories : perfumeCategories;

  const filteredItems = useMemo(() => {
    let result = [...items];
    if (filterCategory !== "all") {
      result = result.filter((item) => item.category === filterCategory);
    }
    switch (sortBy) {
      case "price-low": result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price)); break;
      case "price-high": result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price)); break;
      case "newest": result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    }
    return result;
  }, [items, sortBy, filterCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Banner */}
      <section className="bg-card py-16 border-b border-border">
        <div className="container text-center">
          <SectionHeading
            title={isWatches ? "Men's Watches" : "Men's Fragrances"}
            subtitle={isWatches
              ? "Precision timepieces crafted for the modern man. From boardroom to weekend."
              : "Masculine scents for every occasion. Find your signature fragrance."
            }
          />
        </div>
      </section>

      <section className="py-12">
        <div className="container">
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-4 py-2 text-[10px] font-body font-medium tracking-widest uppercase border transition-colors ${
                    filterCategory === cat
                      ? "border-primary text-primary bg-primary/5"
                      : "border-border text-muted-foreground hover:border-foreground/30"
                  }`}
                >
                  {cat === "all" ? "All" : cat}
                </button>
              ))}
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px] bg-secondary border-border text-foreground">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} {...item} type={isWatches ? "watch" : "perfume"} />
            ))}
          </div>

          {filteredItems.length === 0 && (
            <p className="text-center text-muted-foreground py-20">No products found in this category.</p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ShopPage;
