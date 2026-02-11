/**
 * FAQ / Help page with expandable sections.
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';

const FAQ_SECTIONS = [
  {
    title: 'Shipping & Delivery',
    items: [
      {
        q: 'What are your delivery options?',
        a: 'We offer Standard Delivery (3-5 business days, free on orders over $150), Express Delivery (1-2 business days, $12), and Next Day Delivery ($15, order before 2pm).',
      },
      {
        q: 'Do you ship internationally?',
        a: 'Yes, we ship to over 40 countries worldwide. International delivery typically takes 5-10 business days depending on your location. Customs duties may apply.',
      },
      {
        q: 'How can I track my order?',
        a: 'Once your order is dispatched, you\'ll receive an email with a tracking number. You can also track your order from your account page.',
      },
    ],
  },
  {
    title: 'Returns & Exchanges',
    items: [
      {
        q: 'What is your returns policy?',
        a: 'We offer free returns within 30 days of delivery. Items must be unworn, unwashed, and with all tags attached. Sale items can be returned within 14 days.',
      },
      {
        q: 'How do I make a return?',
        a: 'Log into your account, go to your order history, and select "Return Item". You\'ll receive a prepaid return label via email. Simply drop off your parcel at the nearest collection point.',
      },
      {
        q: 'Can I exchange an item for a different size?',
        a: 'We recommend returning your item for a refund and placing a new order for the size you need, as this ensures stock availability.',
      },
    ],
  },
  {
    title: 'Size Guide',
    items: [
      {
        q: 'How do I find my size?',
        a: 'Each product page includes a size guide specific to that item. As a general guide: XS (UK 6-8), S (UK 8-10), M (UK 10-12), L (UK 12-14), XL (UK 14-16). For shoes, we use EU sizing.',
      },
      {
        q: 'What if something doesn\'t fit?',
        a: 'We offer free returns within 30 days, so you can order with confidence. If you\'re between sizes, we generally recommend sizing up for a more relaxed fit.',
      },
    ],
  },
  {
    title: 'Payment & Security',
    items: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit and debit cards (Visa, Mastercard, Amex), Apple Pay, Google Pay, and PayPal. All payments are processed securely through Stripe.',
      },
      {
        q: 'Is my payment information secure?',
        a: 'Yes, all transactions are encrypted using industry-standard SSL technology. We never store your full card details on our servers.',
      },
      {
        q: 'Do you offer gift cards?',
        a: 'Gift cards are coming soon! Sign up for our newsletter to be the first to know.',
      },
    ],
  },
  {
    title: 'Account & Orders',
    items: [
      {
        q: 'Do I need an account to shop?',
        a: 'No, you can check out as a guest. However, creating an account lets you track orders, save your wishlist, and earn rewards on future purchases.',
      },
      {
        q: 'How do I reset my password?',
        a: 'Click "Forgot Password" on the sign-in page, enter your email, and we\'ll send you a reset link.',
      },
    ],
  },
];

export function FaqPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-semibold text-[var(--color-brand)] mb-2">
        Frequently Asked Questions
      </h1>
      <p className="text-[var(--color-brand-muted)] mb-10">
        Find answers to common questions below. Can't find what you're looking for?{' '}
        <Link to="/contact" className="text-[var(--color-accent)] hover:underline">
          Contact us
        </Link>.
      </p>

      <div className="space-y-10">
        {FAQ_SECTIONS.map((section) => (
          <div key={section.title}>
            <h2 className="text-lg font-semibold text-[var(--color-brand)] mb-4 pb-2 border-b border-[var(--color-brand)]/10">
              {section.title}
            </h2>
            <div className="space-y-0">
              {section.items.map((item) => (
                <FaqItem key={item.q} question={item.q} answer={item.a} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Still need help */}
      <div className="mt-12 pt-8 border-t border-[var(--color-brand)]/10 text-center">
        <h3 className="text-lg font-semibold text-[var(--color-brand)] mb-2">Still have questions?</h3>
        <p className="text-sm text-[var(--color-brand-muted)] mb-4">
          Our customer care team is here to help.
        </p>
        <Link to="/contact" className="text-[var(--color-accent)] hover:underline text-sm">
          Get in Touch
        </Link>
      </div>
    </div>
  );
}


function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[var(--color-brand)]/5">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-medium text-[var(--color-brand)] pr-4">{question}</span>
        <span className="shrink-0 text-[var(--color-brand-muted)] text-lg">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="pb-4 pr-8">
          <p className="text-sm text-[var(--color-brand-muted)] leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}
