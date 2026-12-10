import SEO from '@/components/SEO';
import { Link } from 'react-router-dom';

export default function FaqPage() {
  return (
    <div className="space-y-6">
      <SEO
        title="FAQ"
        description="Frequently asked questions about orders, shipping, and support at Kapda Kraft."
        url="https://kapdakraft.live/faq"
        canonical="https://kapdakraft.live/faq"
      />
      <p className="eyebrow mb-3">A little clarity</p>
      <h1 className="page-title">Frequently asked questions</h1>

      <div className="divide-y divide-border border-y border-border">
        <section className="py-6">
          <h2 className="text-xl">How long does delivery take?</h2>
          <p className="mt-2 text-sm leading-6 text-secondary-text">Delivery timelines vary by product and are shown on each product page. See our <Link to="/shipping" className="text-foreground underline underline-offset-4">delivery information</Link> for more details.</p>
        </section>
        <section className="py-6">
          <h2 className="text-xl">Can I track my order?</h2>
          <p className="mt-2 text-sm leading-6 text-secondary-text">You can check the latest order status from the Orders section of your account.</p>
        </section>
        <section className="py-6">
          <h2 className="text-xl">How can I contact support?</h2>
          <p className="mt-2 text-sm leading-6 text-secondary-text">For help with an order, product, or payment, <Link to="/contact" className="text-foreground underline underline-offset-4">get in touch with us</Link>.</p>
        </section>
      </div>
    </div>
  );
}
