import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Truck, Award, Clock, Star } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { watches, perfumes } from "@/data/products";
import heroWatch from "@/assets/hero-watch.jpg";
import giftSection from "@/assets/gift-section.jpg";
import lifestyleBanner from "@/assets/lifestyle-banner.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroWatch} alt="Luxury watch" width={1920} height={1080} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>
        <div className="container relative z-10">
          <div className="max-w-xl space-y-6 animate-fade-in">
            <p className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-primary">
              Precision on the Wrist. Power in the Scent.
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              Timeless Watches.<br />
              <span className="text-gradient-gold">Distinct Fragrances.</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
              Discover premium men's watches and signature fragrances crafted for style, confidence, and everyday excellence.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/watches">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-gold-dark font-body text-xs tracking-widest uppercase px-8">
                  Shop Watches
                </Button>
              </Link>
              <Link to="/perfumes">
                <Button size="lg" variant="outline" className="border-foreground/20 text-foreground hover:bg-foreground/5 font-body text-xs tracking-widest uppercase px-8">
                  Shop Perfumes
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-b border-border py-8">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Shield, label: "100% Authentic" },
            { icon: Truck, label: "Free Shipping $200+" },
            { icon: Award, label: "Quality Guaranteed" },
            { icon: Clock, label: "Fast Delivery" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center justify-center gap-3">
              <Icon className="h-5 w-5 text-primary" />
              <span className="text-xs font-body font-medium tracking-wider uppercase text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Watches */}
      <section className="py-20">
        <div className="container">
          <SectionHeading title="Featured Watches" subtitle="Precision engineering meets bold design. Find your statement piece." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {watches.map((w) => (
              <ProductCard key={w.id} {...w} type="watch" />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/watches">
              <Button variant="outline" className="border-foreground/20 text-foreground hover:text-primary hover:border-primary font-body text-xs tracking-widest uppercase gap-2">
                View All Watches <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Lifestyle Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img src={lifestyleBanner} alt="Masculine lifestyle" loading="lazy" width={1920} height={800} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/60" />
        </div>
        <div className="container relative z-10 text-center">
          <p className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-primary mb-4">Signature Style</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Elevate Your Presence
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            For men who value time and presence. Luxury essentials designed to complement your ambition.
          </p>
          <Link to="/watches">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-gold-dark font-body text-xs tracking-widest uppercase px-8">
              Explore Collection
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Perfumes */}
      <section className="py-20">
        <div className="container">
          <SectionHeading title="Signature Fragrances" subtitle="Masculine scents that leave a lasting impression. Find your signature." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {perfumes.map((p) => (
              <ProductCard key={p.id} {...p} type="perfume" />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/perfumes">
              <Button variant="outline" className="border-foreground/20 text-foreground hover:text-primary hover:border-primary font-body text-xs tracking-widest uppercase gap-2">
                View All Fragrances <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-20 bg-card">
        <div className="container">
          <SectionHeading title="Shop by Category" subtitle="Browse our curated collections for every occasion." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Luxury Watches", path: "/watches" },
              { name: "Sports Watches", path: "/watches" },
              { name: "Evening Fragrances", path: "/perfumes" },
              { name: "Fresh Scents", path: "/perfumes" },
              { name: "Formal Watches", path: "/watches" },
              { name: "Date Night Scents", path: "/perfumes" },
              { name: "Gift Sets", path: "/watches" },
              { name: "Signature Scents", path: "/perfumes" },
            ].map((cat) => (
              <Link key={cat.name} to={cat.path} className="group">
                <div className="bg-secondary border border-border p-6 text-center hover:border-primary transition-colors">
                  <h3 className="font-heading text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container">
          <SectionHeading title="Why Men Choose Us" subtitle="We serve men who demand quality, style, and authenticity." />
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { title: "Curated Premium Watches", desc: "Hand-selected timepieces from trusted brands worldwide." },
              { title: "Authentic Fragrances", desc: "100% genuine masculine scents, guaranteed." },
              { title: "Quality Craftsmanship", desc: "Every product meets our exacting standards." },
              { title: "Reliable Delivery", desc: "Fast, secure shipping with tracking on every order." },
              { title: "Distinct Style", desc: "Collections curated for every occasion and personality." },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center border border-primary/30">
                  <Star className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading text-sm font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gift Section */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative h-[400px] md:h-auto">
            <img src={giftSection} alt="Gifts for him" loading="lazy" width={1280} height={720} className="w-full h-full object-cover" />
          </div>
          <div className="bg-card flex items-center p-10 md:p-16">
            <div className="space-y-4">
              <p className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-primary">Gift Ideas</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">Gifts for Him</h2>
              <p className="text-muted-foreground leading-relaxed">
                Discover timeless watches and signature scents that make unforgettable gifts for birthdays, anniversaries, graduations, and special milestones.
              </p>
              <Link to="/watches">
                <Button className="bg-primary text-primary-foreground hover:bg-gold-dark font-body text-xs tracking-widest uppercase gap-2 mt-4">
                  Shop Gifts <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container">
          <SectionHeading title="What Our Clients Say" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "James K.", text: "The Executive Chronograph exceeded my expectations. Quality craftsmanship and fast delivery.", rating: 5 },
              { name: "David M.", text: "Oud Absolute is now my signature scent. Incredible longevity and compliment getter.", rating: 5 },
              { name: "Michael R.", text: "Outstanding customer service and authentic products. My go-to store for premium gifts.", rating: 5 },
            ].map((t) => (
              <div key={t.name} className="border border-border p-8 bg-card">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">"{t.text}"</p>
                <p className="font-body text-xs font-semibold tracking-widest uppercase text-foreground">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-card">
        <div className="container text-center max-w-xl">
          <SectionHeading title="Stay Ahead in Style" subtitle="Get exclusive access to new arrivals, limited offers, and men's style inspiration." />
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
            <Button className="bg-primary text-primary-foreground hover:bg-gold-dark font-body text-xs tracking-widest uppercase px-6">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
