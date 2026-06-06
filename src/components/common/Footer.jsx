import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiYoutube, FiInstagram } from 'react-icons/fi';

const footerLinks = {
  about: [
    { label: 'Contact Us', href: '#' },
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Flipkart Stories', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Corporate Information', href: '#' },
  ],
  help: [
    { label: 'Payments', href: '#' },
    { label: 'Shipping', href: '#' },
    { label: 'Cancellation & Returns', href: '#' },
    { label: 'FAQ', href: '#' },
    { label: 'Report Infringement', href: '#' },
  ],
  policy: [
    { label: 'Return Policy', href: '#' },
    { label: 'Terms of Use', href: '#' },
    { label: 'Security', href: '#' },
    { label: 'Privacy', href: '#' },
    { label: 'Sitemap', href: '#' },
    { label: 'Grievance Redressal', href: '#' },
  ],
  social: [
    { label: 'Facebook', href: '#', icon: FiFacebook },
    { label: 'Twitter', href: '#', icon: FiTwitter },
    { label: 'YouTube', href: '#', icon: FiYoutube },
    { label: 'Instagram', href: '#', icon: FiInstagram },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-flipkart-gray-800 text-flipkart-gray-200 mt-4">
      <div className="page-container py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xs font-bold text-flipkart-gray-400 uppercase tracking-wider mb-3">About</h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm hover:text-white hover:underline transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-xs font-bold text-flipkart-gray-400 uppercase tracking-wider mb-3">Help</h3>
            <ul className="space-y-2">
              {footerLinks.help.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm hover:text-white hover:underline transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy */}
          <div>
            <h3 className="text-xs font-bold text-flipkart-gray-400 uppercase tracking-wider mb-3">Consumer Policy</h3>
            <ul className="space-y-2">
              {footerLinks.policy.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm hover:text-white hover:underline transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Address */}
          <div>
            <h3 className="text-xs font-bold text-flipkart-gray-400 uppercase tracking-wider mb-3">Connect With Us</h3>
            <div className="flex items-center gap-3 mb-6">
              {footerLinks.social.map((s) => (
                <a key={s.label} href={s.href} className="text-flipkart-gray-400 hover:text-white transition-colors" aria-label={s.label}>
                  <s.icon size={20} />
                </a>
              ))}
            </div>

            <h3 className="text-xs font-bold text-flipkart-gray-400 uppercase tracking-wider mb-3">Registered Office</h3>
            <p className="text-xs text-flipkart-gray-400 leading-relaxed">
              Flipkart Internet Private Limited,<br />
              Buildings Alyssa, Begonia &<br />
              Clove Embassy Tech Village,<br />
              Outer Ring Road, Devarabeesanahalli,<br />
              Bengaluru, 560103, Karnataka, India
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-flipkart-gray-700 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-xs text-flipkart-gray-400">
            <span>© 2024 Flipkart Clone</span>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:inline">Built with React + Vite + Tailwind CSS</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-flipkart-gray-400">
            <span className="flex items-center gap-1">💳 Secure Payments</span>
            <span className="flex items-center gap-1">🚚 Free Shipping*</span>
            <span className="flex items-center gap-1">↩️ Easy Returns</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
