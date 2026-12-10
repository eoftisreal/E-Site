import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary-bg text-secondary-text">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:grid md:grid-cols-4 md:gap-12 lg:px-8">
        <div className="space-y-4">
          <img
            src="/logo1.png"
            alt="Kapda Kraft"
            className="h-8 w-44 object-contain object-left"
          />
          <p className="max-w-xs text-sm leading-6">
            Clothing for everyday life, thoughtfully selected by Kapda Kraft.
          </p>
        </div>

        <div className="mt-10 md:mt-0">
          <h2 className="eyebrow mb-4 text-foreground">Shop</h2>
          <ul className="space-y-3 text-sm">
            <li><Link to="/products" className="hover:text-foreground">All products</Link></li>
            <li><Link to="/products?tag=Collections" className="hover:text-foreground">Collections</Link></li>
          </ul>
        </div>

        <div className="mt-9 md:mt-0">
          <h2 className="eyebrow mb-4 text-foreground">Support</h2>
          <ul className="space-y-3 text-sm">
            <li><Link to="/contact" className="hover:text-foreground">Contact us</Link></li>
            <li><Link to="/shipping" className="hover:text-foreground">Delivery information</Link></li>
            <li><Link to="/faq" className="hover:text-foreground">FAQs</Link></li>
          </ul>
        </div>

        <div className="mt-9 md:mt-0">
          <h2 className="eyebrow mb-4 text-foreground">We're here to help</h2>
          <p className="max-w-xs text-sm leading-6">Have a question about a piece or an order? Get in touch with our team.</p>
          <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:gap-3">
            Contact us <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Kapda Kraft. All rights reserved.</p>
        <div className="flex gap-5">
          <Link to="/privacy" className="hover:text-foreground">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
