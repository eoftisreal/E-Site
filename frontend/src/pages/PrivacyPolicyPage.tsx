import SEO from '@/components/SEO';
import { useLocation } from 'react-router-dom';

export default function PrivacyPolicyPage() {
  const isDeliveryPage = useLocation().pathname === '/shipping';

  return (
    <div className="mx-auto max-w-4xl py-10 sm:py-16">
      <SEO
        title={isDeliveryPage ? 'Delivery Information' : 'Privacy Policy'}
        description={isDeliveryPage ? 'Delivery and order tracking information for Kapda Kraft.' : 'How Kapda Kraft uses information submitted through the store.'}
      />
      <p className="eyebrow mb-4">{isDeliveryPage ? 'Order support' : 'Your information'}</p>
      <h1 className="page-title mb-8 text-foreground">{isDeliveryPage ? 'Delivery information' : 'Privacy policy'}</h1>
      <div className="prose max-w-none space-y-8 leading-7 text-secondary-text prose-headings:text-foreground">
        {isDeliveryPage ? (
          <>
            <section>
              <h2 className="text-2xl">Order tracking</h2>
              <p>Once your order is placed, you can check its status from the Orders section of your account.</p>
            </section>
            <section>
              <h2 className="text-2xl">Delivery timelines</h2>
              <p>Delivery timelines vary by product and are shown on the product page. Orders are typically processed within 1–3 business days after successful payment confirmation. During busy periods, processing may take longer.</p>
            </section>
            <section>
              <h2 className="text-2xl">Delayed or undelivered orders</h2>
              <p>If your order has not arrived within the expected timeframe, contact us with your order number and we will help you check its status.</p>
            </section>
          </>
        ) : (
          <>
            <section>
              <h2 className="text-2xl">Information we use</h2>
              <p>When you create an account, place an order, or contact us, we use the information you provide to manage your account, fulfill your order, and respond to your request.</p>
            </section>
            <section>
              <h2 className="text-2xl">Browser storage</h2>
              <p>Kapda Kraft stores account and cart information in your browser to support sign-in and preserve your shopping experience.</p>
            </section>
            <section>
              <h2 className="text-2xl">Questions</h2>
              <p>If you have a question about information associated with your account or order, please contact us.</p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
