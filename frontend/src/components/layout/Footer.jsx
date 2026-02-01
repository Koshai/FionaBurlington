import { Link } from 'react-router-dom';
import { config } from '../../lib/config';

const footerLinks = {
  'Customer Care': [
    { to: '/faqs', label: 'FAQs' },
    { to: '/track-order', label: 'Track Your Order' },
    { to: '/shipping', label: 'Shipping' },
    { to: '/returns', label: 'Returns' },
    { to: '/contact', label: 'Contact Us' },
  ],
  'Shopping': [
    { to: '/stores', label: 'Store Locator' },
    { to: '/newsletter', label: 'Newsletter Sign Up' },
    { to: '/account', label: 'My Account' },
    { to: '/size-guide', label: 'Size Guide' },
  ],
  'About': [
    { to: '/our-story', label: 'Our Story' },
    { to: '/sustainability', label: 'Sustainability' },
    { to: '/careers', label: 'Careers' },
  ],
  'Legal': [
    { to: '/terms', label: 'Terms & Conditions' },
    { to: '/privacy', label: 'Privacy Policy' },
    { to: '/cookies', label: 'Cookies' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[var(--color-brand)] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Newsletter */}
        <div className="text-center mb-12 md:mb-16">
          <h3 className="text-xl font-semibold mb-2">Sign Up for 20% Off *</h3>
          <p className="text-white/80 text-sm mb-4 max-w-md mx-auto">
            Be the first to hear about news and offers. New customers enjoy 20% off their first full-priced order.
          </p>
          <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-2 rounded text-[var(--color-brand)] bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-[var(--color-accent)] text-white rounded hover:opacity-90 transition-opacity"
            >
              Sign Up
            </button>
          </form>
          <p className="text-white/60 text-xs mt-2">* Terms and conditions apply</p>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">{heading}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-white/70 hover:text-[var(--color-morning-blue)] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/60">© {new Date().getFullYear()} {config.siteName}</p>
          <p className="text-xs text-white/50">Have a question? Contact us at support@fionaburlington.com</p>
        </div>
      </div>
    </footer>
  );
}
