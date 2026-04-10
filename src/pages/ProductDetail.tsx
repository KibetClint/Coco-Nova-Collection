import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ProductCard";
import { watches, perfumes, type Watch, type Perfume } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Heart, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";
import { useCart } from "@/context/CartContext";

const ProductDetail = () => {
  const { type, id } = useParams();
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  const isWatch = type === "watch";
  const product = isWatch
    ? watches.find((w) => w.id === id)
    : perfumes.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-20 text-center">
          <h1 className="font-heading text-2xl text-foreground">Product not found</h1>
          <Link to="/" className="text-primary mt-4 inline-block">Back to Home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const related = isWatch
    ? watches.filter((w) => w.id !== id).slice(0, 4)
    : perfumes.filter((p) => p.id !== id).slice(0, 4);

  const watch = product as Watch;
  const perfume = product as Perfume;

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      salePrice: product.salePrice,
      image: product.image,
      type: isWatch ? "watch" : "perfume",
    }, qty);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-12">
        <div className="container">
          {/* Breadcrumb */}
          <div className="flex gap-2 text-xs text-muted-foreground mb-8 font-body">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to={isWatch ? "/watches" : "/perfumes"} className="hover:text-primary">
              {isWatch ? "Watches" : "Perfumes"}
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Image */}
            <div className="bg-card aspect-square overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                width={800}
                height={800}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-body font-semibold tracking-[0.3em] uppercase text-primary mb-1">{product.brand}</p>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">{product.name}</h1>
              </div>

              <div className="flex items-center gap-3">
                {product.salePrice ? (
                  <>
                    <span className="font-heading text-2xl font-bold text-primary">${product.salePrice}</span>
                    <span className="font-body text-lg text-muted-foreground line-through">${product.price}</span>
                  </>
                ) : (
                  <span className="font-heading text-2xl font-bold text-foreground">${product.price}</span>
                )}
              </div>

              <p className="text-muted-foreground leading-relaxed">{product.description}</p>

              {/* Specs */}
              <div className="border-t border-b border-border py-6 space-y-3">
                {isWatch ? (
                  <>
                    <SpecRow label="Movement" value={watch.movement} />
                    <SpecRow label="Case Size" value={watch.caseSize} />
                    <SpecRow label="Strap" value={watch.strapMaterial} />
                    <SpecRow label="Water Resistance" value={watch.waterResistance} />
                    <SpecRow label="Glass" value={watch.glassType} />
                    <SpecRow label="Warranty" value={watch.warranty} />
                  </>
                ) : (
                  <>
                    <SpecRow label="Concentration" value={perfume.concentration} />
                    <SpecRow label="Size" value={perfume.size} />
                    <SpecRow label="Top Notes" value={perfume.topNotes.join(", ")} />
                    <SpecRow label="Heart Notes" value={perfume.middleNotes.join(", ")} />
                    <SpecRow label="Base Notes" value={perfume.baseNotes.join(", ")} />
                    <SpecRow label="Longevity" value={perfume.longevity} />
                    <SpecRow label="Projection" value={perfume.projection} />
                    <SpecRow label="Best For" value={perfume.occasion} />
                    <SpecRow label="Season" value={perfume.season} />
                  </>
                )}
              </div>

              {/* Qty + Cart */}
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 text-muted-foreground hover:text-foreground">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4 text-sm font-body font-medium text-foreground">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="p-3 text-muted-foreground hover:text-foreground">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-gold-dark font-body text-xs tracking-widest uppercase py-6"
                >
                  Add to Cart
                </Button>
                <Button variant="outline" size="icon" className="border-border text-muted-foreground hover:text-primary hover:border-primary h-12 w-12">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              {/* Trust */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  { icon: Truck, label: "Free Shipping" },
                  { icon: RotateCcw, label: "Easy Returns" },
                  { icon: Shield, label: "Authentic" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon className="h-4 w-4 text-primary" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 bg-card">
        <div className="container">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {related.map((item) => (
              <ProductCard key={item.id} {...item} type={isWatch ? "watch" : "perfume"} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const SpecRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between text-sm">
    <span className="text-muted-foreground">{label}</span>
    <span className="text-foreground font-medium">{value}</span>
  </div>
);

export default ProductDetail;
