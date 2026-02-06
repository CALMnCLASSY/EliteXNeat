
import { useState } from 'react';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';
import { useLocation, Link } from 'wouter';
import { useCart } from '@/contexts/CartContext';
import SearchModal from '@/components/SearchModal';
import CartDrawer from '@/components/CartDrawer';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [location] = useLocation();
  const { openCart, items } = useCart();

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300">
        <div className="container py-3">
          <div className="flex items-center justify-between gap-4">

            {/* Logo Section */}
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer group">
                <div className="w-10 h-10 bg-foreground text-background rounded-lg flex items-center justify-center font-bold text-xl overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
                  E
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-sm font-bold leading-none tracking-tight">ELITEXNEAT</h1>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">Nairobi, KE</p>
                </div>
              </div>
            </Link>

            {/* Desktop Search Bar */}
            <div
              className="hidden md:flex flex-1 max-w-md mx-6 relative group cursor-text"
              onClick={() => setIsSearchOpen(true)}
            >
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Search size={16} className="text-muted-foreground" />
              </div>
              <input
                readOnly
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-transparent rounded-full text-sm focus:outline-none group-hover:bg-secondary transition-colors cursor-pointer"
              />
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <kbd className="hidden lg:inline-flex items-center gap-1 px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-50 border border-border rounded">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Mobile Search Icon */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="md:hidden p-2 hover:bg-secondary rounded-full transition-colors"
              >
                <Search size={22} />
              </button>

              {/* Country/Flag (Mock) */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 hover:bg-secondary rounded-full cursor-pointer transition-colors">
                <span className="text-base">🇰🇪</span>
                <span className="text-xs font-medium">KES</span>
              </div>

              {/* Cart */}
              <button
                onClick={openCart}
                className="relative p-2 hover:bg-secondary rounded-full transition-colors group"
              >
                <ShoppingCart size={22} className="group-hover:text-accent transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center rounded-full animate-in zoom-in duration-300">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 hover:bg-secondary transition-colors rounded-full"
              >
                {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden border-t border-border bg-background absolute w-full left-0 z-50 animate-in slide-in-from-top-2">
            <div className="container py-4 space-y-4">
              <a href="/" onClick={() => setIsMenuOpen(false)} className="block py-2 text-lg font-medium hover:text-accent">
                Home
              </a>
              <a href="#" className="block py-2 text-lg font-medium hover:text-accent">
                Events
              </a>
              <a href="#" className="block py-2 text-lg font-medium hover:text-accent">
                Tickets
              </a>
              <div className="pt-4 border-t border-border flex items-center gap-4">
                <span className="text-base">🇰🇪 Kenya (KES)</span>
              </div>
            </div>
          </nav>
        )}
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer />
    </>
  );
}
