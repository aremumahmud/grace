import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Icon from '../ui/Icon.jsx';
import { business } from '../../data/business.js';
import { mainNav } from '../../data/navigation.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = router.pathname;

  // Active when the path equals the link, or is nested beneath it
  // (e.g. /services/personal-care keeps "Services" active).
  const isActive = (to) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [router.asPath]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header>
      <div className="wrap nav">
        <Link className="brand" href="/" aria-label={`${business.name} — home`}>
          <img src="/images/logo.png" alt={business.name} width="68" height="68" />
        </Link>

        <nav aria-label="Primary">
          <ul id="menu" className={open ? 'open' : ''}>
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.to}>
                  <Link href={item.to} className={`navlink${isActive(item.to) ? ' active' : ''}`}>
                    {item.label} <Icon name="chevron" size={14} />
                  </Link>
                  <div className="mega" role="menu">
                    {item.children.map((child) => (
                      <Link key={child.to} href={child.to} role="menuitem">
                        <span className="i"><Icon name={child.icon} size={19} /></span>
                        <span>
                          <b>{child.label}</b>
                          <span>{child.desc}</span>
                        </span>
                      </Link>
                    ))}
                    <div className="mega-foot">
                      Non-medical senior care serving the Dallas–Fort Worth area, surrounding communities and East Texas.{' '}
                      {business.paymentAcceptedText}.
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.to}>
                  <Link href={item.to} className={isActive(item.to) ? 'active' : undefined}>
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="nav-r">
          <a className="nav-phone" href={business.phoneHref}>
            <span className="i"><Icon name="phone" size={16} /></span>
            <span>{business.phone}</span>
          </a>
          <Link className="btn btn-g" href="/request-consultation">
            Free Consultation
          </Link>
          <button
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>
    </header>
  );
}
