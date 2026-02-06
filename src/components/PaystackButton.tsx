
import { PaystackButton } from 'react-paystack';
import { toast } from 'sonner';

interface PaystackButtonProps {
    amount: number; // In KES (will be converted to cents)
    email: string;
    metadata?: any;
    onSuccess?: (reference: any) => void;
    onClose?: () => void;
}

export default function PaystackPayment({ amount, email, metadata, onSuccess, onClose }: PaystackButtonProps) {
    const publicKey = "pk_live_4b4f3a0ed97c13680b6a29897e6624734c072f54"; // User provided key

    // Paystack expects amount in kobo/cents
    const amountInCents = amount * 100;

    const componentProps = {
        email,
        amount: amountInCents,
        metadata,
        publicKey,
        text: "Pay Now",
        currency: "KES",
        onSuccess: (reference: any) => {
            toast.success("Payment successful! Reference: " + reference.reference);
            onSuccess?.(reference);
        },
        onClose: () => {
            toast.info("Payment cancelled");
            onClose?.();
        },
    };

    return (
        <div className="w-full">
            {/* @ts-ignore - The types for PaystackButton can sometimes be tricky with custom styles */}
            <PaystackButton
                {...componentProps}
                className="w-full bg-accent text-accent-foreground font-medium py-3 px-4 rounded-sm hover:bg-accent/90 transition-colors uppercase tracking-wide flex items-center justify-center gap-2"
            />
        </div>
    );
}
