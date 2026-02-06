
import { useState } from 'react';
import { ChevronDown, CheckCheck, ListFilter } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/contexts/CartContext';

// Mock Data
const PRODUCTS = [
    {
        id: '73029',
        title: 'FIRST MISTAKE - (ADVANCE)',
        price: 'KES 1,000.00',
        priceNumber: 1000,
        image: '/images/product_image_1.webp',
        badge: 'Limited',
        category: 'Tickets'
    },
    {
        id: '73030',
        title: 'REGRETS ONLY - (GATE)',
        price: 'KES 2,000.00',
        priceNumber: 2000,
        image: '/images/product_image_1.webp',
        badge: 'Popular',
        category: 'Tickets'
    }
];

export default function Home() {
    const [activeTab, setActiveTab] = useState('All');
    const { addItem } = useCart();

    const filteredProducts = activeTab === 'All'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === activeTab);

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            <Header />

            <main className="flex-1 pt-24 pb-16">
                <div className="container">
                    {/* Brand Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2 flex items-center justify-center gap-2">
                            2ms <CheckCheck className="text-blue-500 w-6 h-6 md:w-8 md:h-8" />
                        </h1>
                        <p className="text-muted-foreground font-medium tracking-wide">2 BAD FOR LUV</p>
                    </div>

                    {/* Filter & Toolbar */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-border pb-4">

                        {/* Tabs */}
                        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
                            {['All', 'Events', 'Tickets'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`text-sm font-medium transition-colors whitespace-nowrap pb-2 border-b-2 ${activeTab === tab
                                            ? 'text-accent border-accent'
                                            : 'text-muted-foreground border-transparent hover:text-foreground'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* Sort & Count */}
                        <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
                            <span className="text-sm text-muted-foreground hidden md:inline">
                                {filteredProducts.length} Products
                            </span>
                            <div className="flex items-center gap-2">
                                <button className="flex items-center gap-2 text-sm font-medium hover:bg-secondary px-3 py-1.5 rounded-md transition-colors">
                                    Sort by <ChevronDown size={14} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                {...product}
                                onAddToCart={() => addItem(product)}
                            />
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-muted-foreground">No products found in this category.</p>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
