
import { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const [query, setQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 animate-in fade-in duration-200">
            <div className="container max-w-2xl pt-24 px-4">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 bg-secondary rounded-full hover:bg-muted transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={24} />
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Search products, events..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full bg-secondary border-none text-2xl font-medium py-6 pl-14 pr-4 rounded-lg focus:ring-2 focus:ring-accent outline-none placeholder:text-muted-foreground/50"
                    />
                </div>

                <div className="mt-8">
                    <p className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Popular Searches</p>
                    <div className="flex flex-wrap gap-2">
                        {['Events', 'Tickets', 'Merch', 'VIP'].map((tag) => (
                            <button
                                key={tag}
                                onClick={() => setQuery(tag)}
                                className="px-4 py-2 bg-secondary rounded-full text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                {query && (
                    <div className="mt-8">
                        <div className="flex items-center gap-2 p-4 hover:bg-secondary rounded-lg cursor-pointer group transition-colors">
                            <div className="w-10 h-10 bg-accent/10 rounded-sm flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                                <ArrowRight size={18} />
                            </div>
                            <div>
                                <p className="font-medium">Search for "{query}"</p>
                                <p className="text-xs text-muted-foreground">View all results</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
