import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-20 text-center">
          <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
          <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">Discover our collection of premium watches and fragrances.</p>
          <Link to="/">
            <Button className="bg-primary text-primary-foreground hover:bg-gold-dark font-body text-xs tracking-widest uppercase">
              Continue Shopping
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="py-12">
        <div className="container">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-10">Shopping Cart</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Items */}
            <div className="lg:col-span-2 space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 border border-border p-4 bg-card">
                  <Link to={`/product/${item.type}/${item.id}`}>
                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover shrink-0" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-body font-semibold tracking-widest uppercase text-muted-foreground">{item.brand}</p>
                    <Link to={`/product/${item.type}/${item.id}`}>
                      <h3 className="font-heading text-base font-semibold text-foreground truncate">{item.name}</h3>
                    </Link>
                    <p className="text-sm font-semibold text-primary mt-1">${item.salePrice || item.price}</p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-muted-foreground hover:text-foreground">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-xs font-body font-medium text-foreground">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-muted-foreground hover:text-foreground">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border border-border bg-card p-6 h-fit space-y-6">
              <h2 className="font-heading text-lg font-bold text-foreground">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="text-foreground">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className="text-foreground">{totalPrice >= 200 ? "Free" : "$15.00"}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-semibold text-foreground">
                  <span>Total</span>
                  <span className="text-primary text-lg">${(totalPrice + (totalPrice >= 200 ? 0 : 15)).toFixed(2)}</span>
                </div>
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-gold-dark font-body text-xs tracking-widest uppercase py-6">
                Proceed to Checkout
              </Button>
              <Link to="/" className="block text-center text-xs text-muted-foreground hover:text-primary transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default CartPage;
