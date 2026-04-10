import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Instagram, Facebook, Twitter } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src={logo}
              alt="Coco Nova Collection"
              className="h-12 w-auto mb-4"
            />
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Timeless watches. Distinct fragrances. Built for men of presence.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-body text-xs font-semibold tracking-widest uppercase text-foreground mb-4">
              Shop
            </h4>
            <ul className="space-y-3">
              {[
                "Watches",
                "Perfumes",
                "New Arrivals",
                "Best Sellers",
                "Gifts",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-body text-xs font-semibold tracking-widest uppercase text-foreground mb-4">
              Support
            </h4>
            <ul className="space-y-3">
              {["Contact Us", "FAQ", "Shipping & Returns", "Track Order"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to={`/${item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-body text-xs font-semibold tracking-widest uppercase text-foreground mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {[
                "Privacy Policy",
                "Terms & Conditions",
                "Authenticity Guarantee",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-body text-xs font-semibold tracking-widest uppercase text-foreground mb-4">
              Stay Ahead in Style
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get exclusive access to new arrivals and limited offers.
            </p>
            <div className="flex gap-2">
              <Input
                placeholder="Your email"
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-gold-dark shrink-0">
                Join
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Coco Nova Collection. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-muted-foreground">
              100% Authentic
            </span>
            <span className="text-xs text-muted-foreground">
              Secure Payments
            </span>
            <span className="text-xs text-muted-foreground">Fast Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
