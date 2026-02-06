
import { Link } from 'wouter';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4">
            <h1 className="text-4xl font-bold mb-4">404</h1>
            <p className="text-muted-foreground mb-8">Page not found</p>
            <Link href="/" className="px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity">
                Return Home
            </Link>
        </div>
    );
}
