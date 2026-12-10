import SEO from '@/components/SEO';
import { ArrowUpRight } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl py-10 sm:py-16">
      <SEO title="Contact Us" description="Get in touch with Kapda Kraft for support, order inquiries, or general questions." />
      <p className="eyebrow mb-4">We're here to help</p>
      <h1 className="page-title mb-5 text-foreground">Get in touch</h1>
      <p className="mb-10 max-w-2xl text-base leading-7 text-secondary-text">
        Questions about a product, your order, or anything else? Reach out and our team will be happy to help.
      </p>

      <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
          <div className="bg-background p-6 sm:p-8">
            <p className="eyebrow mb-3">Email</p>
            <a href="mailto:thecoinrx@gmail.com" className="inline-flex items-center gap-2 text-lg text-foreground hover:underline">
              thecoinrx@gmail.com <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="bg-background p-6 sm:p-8">
            <p className="eyebrow mb-3">Instagram</p>
            <p>
              <a
                href="https://instagram.com/kapdakraft01"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg text-foreground hover:underline"
              >
                @kapdakraft01 <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="bg-background p-6 sm:p-8">
            <p className="eyebrow mb-3">Office hours</p>
            <p className="text-sm text-foreground">Monday–Saturday · 10 am–7 pm</p>
            <p className="mt-1 text-sm text-secondary-text">Sunday · Closed</p>
          </div>
      </div>
    </div>
  );
}
