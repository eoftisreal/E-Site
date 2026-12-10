import SEO from '@/components/SEO';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl py-10 sm:py-16">
      <SEO title="About Us" description="Learn more about Kapda Kraft and our curated collection of clothing and accessories." />
      <p className="eyebrow mb-4">The story behind the store</p>
      <h1 className="page-title mb-8 text-foreground">About Kapda Kraft</h1>
      <div className="prose prose-lg max-w-3xl space-y-6 text-secondary-text prose-headings:text-foreground">
        <p className="text-xl leading-8">
          Welcome to Kapda Kraft, where fashion meets elegance. We believe that what you wear is an extension of who you are, and our mission is to provide you with thoughtfully crafted apparel that empowers you to express your true self.
        </p>
        <p>
          Kapda Kraft brings together clothing and accessories for everyday wear, with styles chosen to make getting dressed feel personal and effortless.
        </p>
        <p>
          Explore the collection and find pieces that feel right for your own style.
        </p>
      </div>
      <Link to="/products" className="mt-8 inline-flex min-h-12 items-center bg-foreground px-6 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-foreground/85">
        Explore the collection
      </Link>
    </div>
  );
}
