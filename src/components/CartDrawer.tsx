
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import PaystackPayment from './PaystackButton';
import { useState } from 'react';

export default function CartDrawer() {
    const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal } = useCart();
    const [email, setEmail] = useState('');

    if (!isOpen) return null;

    const handlePaymentSuccess = () => {
        // Clear cart or redirect
        // For now, we just close the cart
        closeCart();
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity"
                onClick={closeCart}
            />

            {/* Drawer */}
            <div className="fixed top-0 right-0 bottom-0 w-full sm:w-[400px] bg-background border-l border-border z-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-border">
                    <h2 className="text-lg font-bold">Shopping Cart ({items.reduce((acc, item) => acc + item.quantity, 0)})</h2>
                    <button
                        onClick={closeCart}
                        className="p-2 hover:bg-secondary rounded-sm transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                            <p>Your cart is empty</p>
                            <button
                                onClick={closeCart}
                                className="mt-4 text-accent hover:underline"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex gap-4">
                                <div className="w-20 h-20 bg-secondary rounded-sm overflow-hidden flex-shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-sm font-medium line-clamp-2">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">{item.price}</p>

                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center border border-border rounded-sm">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="p-1 hover:bg-secondary transition-colors"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="p-1 hover:bg-secondary transition-colors"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-muted-foreground hover:text-destructive transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="border-t border-border p-4 bg-background space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">Subtotal</span>
                            <span className="text-lg font-bold">KES {subtotal.toLocaleString()}</span>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                Email Address (Required for Payment)
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-3 py-2 border border-border rounded-sm focus:outline-none focus:ring-1 focus:ring-accent bg-secondary/50"
                            />
                        </div>

                        <p className="text-xs text-muted-foreground">
                            Secure payment processed by Paystack.
                        </p>

                        {email && email.includes('@') ? (
                            <PaystackPayment
                                amount={subtotal}
                                email={email}
                                metadata={{
                                    custom_fields: [
                                        {
                                            display_name: "Cart Items",
                                            variable_name: "cart_items",
                                            value: items.map(i => `${i.quantity}x ${i.title}`).join(', ')
                                        }
                                    ]
                                }}
                                onSuccess={handlePaymentSuccess}
                            />
                        ) : (
                            <button disabled className="btn-primary w-full opacity-50 cursor-not-allowed">
                                Enter Email to Checkout
                            </button>
                        )}
                    </div>
                )}
            </div>
        </>
    );
}
