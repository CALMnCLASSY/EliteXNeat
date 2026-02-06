
import { Link } from 'wouter';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
    id: string;
    title: string;
    price: string;
    image: string;
    badge?: string;
    onAddToCart?: () => void;
}

export default function ProductCard({ id, title, price, image, badge, onAddToCart }: ProductCardProps) {
    return (
        <div className="group relative flex flex-col">
            <Link href={`/product/${id}`}>
                <div className="relative aspect-square overflow-hidden bg-secondary rounded-lg mb-4 cursor-pointer">
                    {badge && (
                        <div className="absolute top-2 left-2 z-10">
                            <span className="bg-background/80 backdrop-blur-md px-2 py-1 text-xs font-bold uppercase tracking-wider rounded-sm shadow-sm">
                                {badge}
                            </span>
                        </div>
                    )}
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
            </Link>

            <div className="flex justify-between items-start gap-4">
                <Link href={`/product/${id}`}>
                    <div className="cursor-pointer">
                        <h3 className="font-bold text-lg leading-tight group-hover:text-accent transition-colors">
                            {title}
                        </h3>
                        <p className="text-muted-foreground font-mono mt-1">{price}</p>
                    </div>
                </Link>

                <button
                    onClick={(e) => {
                        e.preventDefault();
                        onAddToCart?.();
                    }}
                    className="p-2 border border-border rounded-full hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-300 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus:opacity-100 focus:translate-y-0"
                    aria-label="Add to cart"
                >
                    <ShoppingCart size={18} />
                </button>
            </div>
        </div>
    );
}
