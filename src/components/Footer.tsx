import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin } from 'lucide-react';

/**
 * Footer Component - Minimalist Luxury
 * Features:
 * - Contact information
 * - Social media links
 * - Legal links
 * - Clean, minimal design
 */

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-foreground rounded-sm flex items-center justify-center">
                <img
                  src="/images/logo.webp"
                  alt="EliteXNeat"
                  className="w-full h-full object-cover rounded-sm"
                />
              </div>
              <span className="text-lg font-bold">elite rnb.</span>
            </div>
            <p className="text-sm text-muted-foreground">2 BAD FOR LUV</p>
            <p className="text-xs text-muted-foreground mt-4">© 2024 EliteXNeat. All rights reserved.</p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Categories</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Tickets
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Products
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <a href="tel:+254759148480" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  +254 759148480
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <a href="mailto:2msmoneymotion@gmail.com" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  2msmoneymotion@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  Nairobi, Kenya
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="divider mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Social Links */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Follow Us</span>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-border hover:bg-secondary transition-colors rounded-sm"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-border hover:bg-secondary transition-colors rounded-sm"
                aria-label="Twitter"
              >
                <Twitter size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-border hover:bg-secondary transition-colors rounded-sm"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-border hover:bg-secondary transition-colors rounded-sm"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Terms of Use
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Refunds & Returns
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
