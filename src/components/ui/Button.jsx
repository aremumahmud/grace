import { Link } from 'react-router-dom';

const VARIANT = { gold: 'btn-g', outline: 'btn-o', white: 'btn-w' };

/**
 * Unified button. Renders a router <Link> (to), an anchor (href), or a <button>.
 */
export default function Button({
  to,
  href,
  variant = 'gold',
  className = '',
  children,
  ...rest
}) {
  const cls = `btn ${VARIANT[variant] || VARIANT.gold}${className ? ` ${className}` : ''}`;

  if (to) {
    return <Link to={to} className={cls} {...rest}>{children}</Link>;
  }
  if (href) {
    return <a href={href} className={cls} {...rest}>{children}</a>;
  }
  return <button className={cls} {...rest}>{children}</button>;
}
