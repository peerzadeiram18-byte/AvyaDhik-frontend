import { Link, NavLink } from 'react-router-dom';
import './Footer.css';

/* Logo icon lives in /public, so it is referenced by URL (not imported). */
const LOGO_ICON = '/icon-512.png';

/* The icon is the emblem only, so the brand name is set as live text beside it.
   If icon-512.png already contains the "AVYADHIK" text, set this to false. */
const SHOW_BRAND_TEXT = true;

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Trust & Credibility', to: '/trust-credibility' },
  { label: 'Contact / Enquire', to: '/contact' },
];

const serviceLinks = [
  { label: 'Hospital & Healthcare Services', to: '/services/hospital-healthcare' },
  { label: 'Care, Equipment & Facility Support', to: '/services/care-equipment-facility' },
  { label: 'Digital & Technology Services', to: '/services/digital-technology' },
];

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Disclaimer', to: '/disclaimer' },
];

const OFFICE_ADDRESS =
  'Shop no. 13, Moreshwar Bldg, Near Alaknanda Bldg, Rawalpada, Dahisar East, Mumbai, Maharashtra 400068';

// Opens Google Maps (or the Maps app on phones) searching for the address.
// For an exact pin, open the shop in Google Maps, click Share, copy the link
// and paste it here instead.
const OFFICE_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  OFFICE_ADDRESS
)}`;

// Same details as the Contact page. Add `href` ('tel:...', 'mailto:...' or an
// https link) to turn an entry into a link. An empty `value` shows "to be added".
// `ariaLabel` is optional and replaces the link text for screen readers.
const contactDetails = [
  {
    label: 'Office address',
    value: OFFICE_ADDRESS,
    href: OFFICE_MAP_URL,
    ariaLabel: `${OFFICE_ADDRESS} (opens in Google Maps in a new tab)`,
  },
  { label: 'Phone', value: '+91 91521 29733', href: 'tel:+919152129733' },
  // { label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' }, // old number (disabled)
  { label: 'Email', value: 'connect@avyadhik.com', href: 'mailto:connect@avyadhik.com' },
];

// Social icons (inline SVG, so no extra dependency). Set `href` to the real
// profile URL later. While `href` is empty the icon is shown as a plain,
// non-interactive badge (not a link, not a tab stop).
const socialLinks = [
  {
    label: 'Instagram',
    href: '',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    label: 'Facebook',
    href: '',
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    label: 'LinkedIn',
    href: '',
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
];

// NavLink adds aria-current="page" to the link for the page being viewed.
function FooterLinks({ items, className }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.to}>
          <NavLink to={item.to} end>
            <span>{item.label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

function SocialIcon({ icon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icon}
    </svg>
  );
}

function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Move keyboard focus up too, so the next Tab does not jump back to the footer.
  const heading = document.querySelector('h1');
  if (heading) {
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    // Remove the temporary tabindex once focus leaves, so we don't leave
    // a stray focusable <h1> behind in the page.
    heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
  }

  // 'auto' is the valid value for "no animation" ('instant' is not in the spec).
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}

export default function Footer() {
  return (
    <footer className="footer">
      {/* .footer__inner is full-width with fluid side padding (no max-width box),
          so there is no big empty band on the left and right of wide screens. */}
      <div className="footer__inner footer__grid">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo" aria-label="AVYADHIK Healthcare Group home">
            <span className="footer__logo-tile">
              <img
                src={LOGO_ICON}
                alt={SHOW_BRAND_TEXT ? '' : 'AVYADHIK Healthcare Group'}
                className="footer__logo-img"
                width="64"
                height="64"
                loading="lazy"
                decoding="async"
              />
            </span>
            {SHOW_BRAND_TEXT && (
              <span className="footer__logo-text" aria-hidden="true">
                <span className="footer__logo-name">AVYADHIK</span>
                <span className="footer__logo-sub">Healthcare Group</span>
              </span>
            )}
          </Link>

          {/* .footer__brand-body is a flex column: its `gap` sets the space
              between the statement and the social icons (see Footer.css). */}
          <div className="footer__brand-body">
            <p className="footer__statement">
              Care. Equipment. Technology. Wellbeing. Supporting healthcare and
              connecting solutions for healthcare establishments, care providers,
              businesses and individuals.
            </p>

            {/* Social icons. Real links once `href` is set; until then they are
                plain badges, so keyboard and screen-reader users are not sent
                to a dead "#" link. */}
            <ul className="footer__social" aria-label="Social media">
              {socialLinks.map(({ label, href, icon }) => (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      className="footer__social-link"
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SocialIcon icon={icon} />
                    </a>
                  ) : (
                    <span
                      className="footer__social-link footer__social-link--idle"
                      role="img"
                      aria-label={label}
                    >
                      <SocialIcon icon={icon} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Navigation */}
        <nav className="footer__col footer__col--nav" aria-labelledby="footer-nav-heading">
          <h3 className="footer__heading" id="footer-nav-heading">Navigate</h3>
          <FooterLinks items={quickLinks} className="footer__nav-list" />
        </nav>

        {/* Services */}
        <nav className="footer__col" aria-labelledby="footer-services-heading">
          <h3 className="footer__heading" id="footer-services-heading">Our Services</h3>
          <FooterLinks items={serviceLinks} />
        </nav>

        {/* Contact */}
        <section className="footer__col footer__col--contact" aria-labelledby="footer-contact-heading">
          <h3 className="footer__heading" id="footer-contact-heading">Contact</h3>
          <ul className="footer__contact">
            {contactDetails.map(({ label, value, href, ariaLabel }) => (
              <li key={label}>
                {/* Label sits above the value so long addresses and emails
                    get the full column width instead of wrapping beside it. */}
                <span className="footer__contact-label">{label}</span>
                {href ? (
                  <a
                    href={href}
                    aria-label={ariaLabel}
                    /* Web links (the maps link) open in a new tab;
                       tel: and mailto: links stay as they are. */
                    {...(href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <span>{value}</span>
                  </a>
                ) : (
                  <span className="footer__contact-value">{value || 'to be added'}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Decorative oversized wordmark */}
      <p className="footer__wordmark" aria-hidden="true">
        AVYADHIK
      </p>

      <div className="footer__bottom">
        <div className="footer__inner footer__bottom-inner">
          <p>© {new Date().getFullYear()} AVYADHIK Healthcare Group. All rights reserved.</p>
          <FooterLinks items={legalLinks} className="footer__legal" />
          <button type="button" className="footer__top" onClick={scrollToTop}>
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}