
import { useState, useEffect } from 'react';
import { ChevronDown, Share2, ShoppingCart } from 'lucide-react';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';

interface AccordionItem {
    id: string;
    title: string;
    content: string;
}

// Mock Database for demo purposes
const PRODUCTS: Record<string, any> = {
    '73030': {
        id: '73030',
        title: 'REGRETS ONLY - (GATE)',
        price: 'KES 2,000.00',
        priceNumber: 2000,
        badge: 'FEB',
        badgeDate: '14',
        date: 'Sat, Feb 14 - 3:00 PM',
        endDate: 'End: Sun, Feb 15 - 1:00 AM',
        location: 'THE ATTIC ROOF TOP BAR WESTLANDS, Nairobi, Kenya',
        description: 'An elite RnB x neat experience. Early access for the ones who don\'t overthink. Limited tickets. Once they\'re gone, there\'s no going back.',
        images: ['/images/product_image_1.webp'],
        accordionItems: [
            {
                id: 'details',
                title: 'Event Details',
                content: 'This is an exclusive event featuring an elite RnB experience. Limited tickets available. The event takes place at The Attic Rooftop Bar in Westlands, Nairobi. Early access is reserved for those who appreciate quality over quantity.',
            },
            {
                id: 'location',
                title: 'Location & Venue',
                content: 'The Attic Rooftop Bar, Raddison Park Inn, Westlands, Nairobi, Kenya. The venue offers a premium rooftop experience with stunning city views and an intimate atmosphere perfect for this exclusive event.',
            },
            {
                id: 'terms',
                title: 'Terms & Conditions',
                content: 'Tickets are non-refundable once purchased. Entry is strictly limited to ticket holders. Valid ID required at entry. Please arrive 15 minutes before the event start time. No outside drinks permitted.',
            },
            {
                id: 'faq',
                title: 'Frequently Asked Questions',
                content: 'Q: Can I transfer my ticket? A: Tickets are personal and non-transferable. Q: What is the dress code? A: Smart casual attire recommended. Q: Is there parking available? A: Limited parking available at the venue.',
            },
        ]
    },
    '73029': {
        id: '73029',
        title: 'FIRST MISTAKE - (ADVANCE)',
        price: 'KES 1,000.00',
        priceNumber: 1000,
        badge: 'FEB',
        badgeDate: '14',
        date: 'Sat, Feb 14 - 3:00 PM',
        endDate: 'End: Sun, Feb 15 - 1:00 AM',
        location: 'THE ATTIC ROOF TOP BAR WESTLANDS, Nairobi, Kenya',
        description: 'The first mistake was thinking you could miss this.',
        images: ['/images/product_image_1.webp'], // Placeholder
        accordionItems: [
            {
                id: 'details',
                title: 'Event Details',
                content: 'Early bird tickets including entry.',
            },
            {
                id: 'terms',
                title: 'Terms & Conditions',
                content: 'Standard terms apply.'
            }
        ]
    }
};


export default function ProductDetail({ params }: { params: { id: string } }) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [expandedAccordion, setExpandedAccordion] = useState<string | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [location] = useLocation();
    const { addItem } = useCart();

    // Default to the main product if ID not found or not provided
    const productId = params?.id || '73030';
    const product = PRODUCTS[productId] || PRODUCTS['73030'];

    // Reset state when product changes
    useEffect(() => {
        setCurrentImageIndex(0);
        setExpandedAccordion(null);
        setQuantity(1);
    }, [productId]);

    const toggleAccordion = (id: string) => {
        setExpandedAccordion(expandedAccordion === id ? null : id);
    };

    const handleQuantityChange = (value: number) => {
        if (value > 0) {
            setQuantity(value);
        }
    };

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            title: product.title,
            price: product.price,
            priceNumber: product.priceNumber,
            image: product.images[0]
        }, quantity);
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Header />

            {/* Main Product Section */}
            <main className="pt-20 pb-16">
                <div className="container">
                    {/* Breadcrumb */}
                    <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
                        <a href="/" className="hover:text-foreground transition-colors">Products</a>
                        <span>/</span>
                        <span>{product.title}</span>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
                        {/* Left Column - Product Image */}
                        <div className="lg:col-span-2">
                            <div className="product-image-container">
                                <img
                                    src={product.images[currentImageIndex]}
                                    alt={product.title}
                                    className="product-image"
                                />
                            </div>

                            {/* Image Indicators */}
                            {product.images.length > 1 && (
                                <div className="flex gap-2 mt-4">
                                    {product.images.map((_: string, index: number) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentImageIndex(index)}
                                            className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentImageIndex
                                                ? 'bg-foreground w-8'
                                                : 'bg-border hover:bg-muted'
                                                }`}
                                            aria-label={`View image ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right Column - Product Details */}
                        <div className="lg:col-span-1">
                            {/* Badge */}
                            <div className="mb-6 flex items-center gap-2">
                                <span className="badge-accent">{product.badge}</span>
                                <span className="text-sm text-muted-foreground">{product.badgeDate}</span>
                            </div>

                            {/* Title */}
                            <h1 className="mb-4 text-3xl lg:text-4xl font-bold leading-tight">
                                {product.title}
                            </h1>

                            {/* Divider */}
                            <div className="divider mb-6" />

                            {/* Price */}
                            <div className="mb-6">
                                <p className="text-xs text-muted-foreground label mb-2">Price</p>
                                <p className="price">{product.price}</p>
                            </div>

                            {/* Date & Time */}
                            <div className="mb-6">
                                <p className="text-xs text-muted-foreground label mb-2">Date & Time</p>
                                <p className="text-sm font-medium">{product.date}</p>
                                <p className="text-xs text-muted-foreground mt-1">{product.endDate}</p>
                            </div>

                            {/* Location */}
                            <div className="mb-8">
                                <p className="text-xs text-muted-foreground label mb-2">Location</p>
                                <p className="text-sm font-medium">{product.location}</p>
                            </div>

                            {/* Divider */}
                            <div className="divider mb-6" />

                            {/* Quantity Selector */}
                            <div className="mb-6">
                                <p className="text-xs text-muted-foreground label mb-3">Quantity</p>
                                <div className="flex items-center gap-4 border border-border">
                                    <button
                                        onClick={() => handleQuantityChange(quantity - 1)}
                                        className="w-12 h-12 flex items-center justify-center hover:bg-secondary transition-colors"
                                        aria-label="Decrease quantity"
                                    >
                                        −
                                    </button>
                                    <span className="text-lg font-medium">{quantity}</span>
                                    <button
                                        onClick={() => handleQuantityChange(quantity + 1)}
                                        className="w-12 h-12 flex items-center justify-center hover:bg-secondary transition-colors ml-auto"
                                        aria-label="Increase quantity"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="space-y-3 mb-6">
                                <button
                                    onClick={handleAddToCart}
                                    className="btn-primary flex items-center justify-center gap-2"
                                >
                                    <ShoppingCart size={18} />
                                    Buy Now
                                </button>
                                <button
                                    onClick={handleAddToCart}
                                    className="btn-secondary flex items-center justify-center gap-2"
                                >
                                    Add to Cart
                                </button>
                            </div>

                            {/* Share Button */}
                            <button className="w-full flex items-center justify-center gap-2 py-3 text-foreground hover:text-accent transition-colors border border-border">
                                <Share2 size={18} />
                                <span className="text-sm font-medium">Share Product</span>
                            </button>
                        </div>
                    </div>

                    {/* Product Description */}
                    <div className="mb-16">
                        <div className="divider mb-8" />
                        <div className="max-w-3xl">
                            <h2 className="text-2xl font-bold mb-4">About This Event</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                {product.description}
                            </p>
                        </div>
                    </div>

                    {/* Accordion Sections */}
                    <div className="mb-16">
                        <div className="divider mb-8" />
                        <h2 className="text-2xl font-bold mb-8">Product Details</h2>

                        <div className="max-w-3xl space-y-0 border border-border">
                            {product.accordionItems.map((item: AccordionItem) => (
                                <div key={item.id} className="border-b border-border last:border-b-0">
                                    <button
                                        onClick={() => toggleAccordion(item.id)}
                                        className="accordion-trigger"
                                    >
                                        <span>{item.title}</span>
                                        <ChevronDown
                                            size={20}
                                            className={`transition-transform duration-200 ${expandedAccordion === item.id ? 'rotate-180' : ''
                                                }`}
                                        />
                                    </button>

                                    {expandedAccordion === item.id && (
                                        <div className="accordion-content">
                                            <p className="text-base leading-relaxed">{item.content}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
