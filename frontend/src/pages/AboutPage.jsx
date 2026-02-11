/**
 * About / Our Story page.
 */
import { Link } from 'react-router-dom';
import { config } from '../lib/config';
import { Button } from '../components/ui/Button';

export function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[var(--color-brand)] text-white py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-white/70 mb-3">Our Story</p>
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6">
            {config.siteName}
          </h1>
          <p className="text-lg text-white/85 leading-relaxed">
            A lifestyle brand built on the belief that timeless design and exceptional quality
            should be the foundation of every wardrobe.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)] mb-4">
              Timeless Over Trendy
            </h2>
            <p className="text-[var(--color-brand-muted)] leading-relaxed mb-4">
              Founded with a simple vision: to create pieces that women reach for season after season.
              We don't chase trends. Instead, we invest in designs that transcend the fashion cycle
              — clothes that feel as relevant five years from now as they do today.
            </p>
            <p className="text-[var(--color-brand-muted)] leading-relaxed">
              Every piece in our collection is designed in-house by our London studio, where our
              team of designers draw inspiration from art, architecture, and the modern woman's
              multifaceted life.
            </p>
          </div>
          <div className="aspect-[4/5] bg-[var(--color-peach)]/30 rounded-lg" />
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)] text-center mb-12">
            What We Stand For
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: 'Quality First',
                description: 'We source the finest fabrics — Italian wool, silk, sustainably-grown cotton — and work with trusted manufacturers who share our exacting standards.',
              },
              {
                title: 'Considered Design',
                description: 'Every seam, button, and hem is carefully considered. We obsess over fit, proportion, and the small details that elevate a garment from good to exceptional.',
              },
              {
                title: 'Lasting Wardrobes',
                description: 'We believe in buying less but buying better. Our pieces are designed to be worn, loved, and kept — not discarded after a single season.',
              },
            ].map((value) => (
              <div key={value.title} className="text-center">
                <h3 className="text-lg font-semibold text-[var(--color-brand)] mb-3">{value.title}</h3>
                <p className="text-sm text-[var(--color-brand-muted)] leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-semibold text-[var(--color-brand)] mb-4">
          Discover the Collection
        </h2>
        <p className="text-[var(--color-brand-muted)] mb-8">
          Explore pieces designed for the way you live.
        </p>
        <Link to="/shop">
          <Button variant="primary" size="lg">Shop Now</Button>
        </Link>
      </section>
    </div>
  );
}
