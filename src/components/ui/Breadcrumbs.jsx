import { Link } from 'react-router-dom';

/**
 * Visual breadcrumb trail. `trail` is [{ name, path }]; the last item renders
 * as plain text (current page).
 */
export default function Breadcrumbs({ trail }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      {trail.map((item, i) => {
        const isLast = i === trail.length - 1;
        return (
          <span key={item.path}>
            {isLast ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <>
                <Link to={item.path}>{item.name}</Link>
                {' / '}
              </>
            )}
          </span>
        );
      })}
    </nav>
  );
}
