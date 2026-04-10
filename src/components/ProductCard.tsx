import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  id: string;
  name: string;
  brand: string;
  price: number;
  salePrice?: number;
  image: string;
  type: "watch" | "perfume";
  isNew?: boolean;
  isBestSeller?: boolean;
  shortDescription: string;
}

const ProductCard = ({ id, name, brand, price, salePrice, image, type, isNew, isBestSeller, shortDescription }: ProductCardProps) => {
  return (
    <div className="group relative">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        {isNew && (
          <span className="bg-primary text-primary-foreground text-[10px] font-body font-semibold tracking-widest uppercase px-3 py-1">
            New
          </span>
        )}
        {isBestSeller && (
          <span className="bg-secondary text-secondary-foreground text-[10px] font-body font-semibold tracking-widest uppercase px-3 py-1">
            Best Seller
          </span>
        )}
        {salePrice && (
          <span className="bg-destructive text-destructive-foreground text-[10px] font-body font-semibold tracking-widest uppercase px-3 py-1">
            Sale
          </span>
        )}
      </div>

      {/* Wishlist */}
      <button className="absolute top-3 right-3 z-10 p-2 text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100">
        <Heart className="h-5 w-5" />
      </button>

      {/* Image */}
      <Link to={`/product/${type}/${id}`}>
        <div className="relative overflow-hidden bg-card aspect-square mb-4">
          <img
            src={image}
            alt={name}
            loading="lazy"
            width={800}
            height={800}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-background/0 group-hover:bg-background/10 transition-colors" />
        </div>
      </Link>

      {/* Info */}
      <div className="space-y-1">
        <p className="text-[10px] font-body font-medium tracking-widest uppercase text-muted-foreground">{brand}</p>
        <Link to={`/product/${type}/${id}`}>
          <h3 className="font-heading text-base font-semibold text-foreground group-hover:text-primary transition-colors">{name}</h3>
        </Link>
        <p className="text-xs text-muted-foreground line-clamp-1">{shortDescription}</p>
        <div className="flex items-center gap-2 pt-1">
          {salePrice ? (
            <>
              <span className="font-body text-sm font-semibold text-primary">${salePrice}</span>
              <span className="font-body text-sm text-muted-foreground line-through">${price}</span>
            </>
          ) : (
            <span className="font-body text-sm font-semibold text-foreground">${price}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
