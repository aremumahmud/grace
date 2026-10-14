import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import { business } from '../../data/business.js';
import { mainNav } from '../../data/navigation.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header>
      <div className="wrap nav">
        <Link className="brand" to="/" aria-label={`${business.name} — home`}>
          <img src="/images/logo.png" alt={business.name} width="68" height="68" />
        </Link>

        <nav aria-label="Primary">
          <ul id="menu" className={open ? 'open' : ''}>
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `navlink${isActive ? ' active' : ''}`}
                    end={false}
                  >
                    {item.label} <Icon name="chevron" size={14} />
                  </NavLink>
                  <div className="mega" role="menu">
                    {item.children.map((child) => (
                      <Link key={child.to} to={child.to} role="menuitem">
                        <span className="i"><Icon name={child.icon} size={19} /></span>
                        <span>
                          <b>{child.label}</b>
                          <span>{child.desc}</span>
                        </span>
                      </Link>
                    ))}
                    <div className="mega-foot">
                      Non-medical senior care in {business.address.city}, {business.address.region} — serving all of DFW and surrounding areas.{' '}
                      {business.paymentAcceptedText}.
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => (isActive ? 'active' : undefined)}
                    end={item.to === '/'}
                  >
                    {item.label}
                  </NavLink>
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
          <Link className="btn btn-g" to="/request-consultation">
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
