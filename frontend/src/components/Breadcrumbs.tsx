import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Breadcrumbs.css';

const Breadcrumbs: React.FC = () => {
  const location = useLocation();

  const breadcrumbLabels: Record<string, string> = {
    '/': 'Главная',
    '/services': 'Услуги',
    '/cart': 'Заявка',
    '/service': 'Детали услуги'
  };

  const pathnames = location.pathname.split('/').filter(x => x);

  const breadcrumbs = pathnames.map((pathname, index) => {
    const route = `/${pathnames.slice(0, index + 1).join('/')}`;
    const label = breadcrumbLabels[route] || pathname;

    return {
      path: route,
      label: label
    };
  });

  // на главной странице, не показываем breadcrumbs
  if (pathnames.length === 0) {
    return null;
  }

  return (
    <nav className="breadcrumbs-container mb-4" aria-label="breadcrumb">
      <ol className="breadcrumbs-list">
        <li className="breadcrumbs-item">
          <Link to="/" className="breadcrumbs-link">
            Главная
          </Link>
          {breadcrumbs.length > 0 && <span className="breadcrumbs-separator"> / </span>}
        </li>

        {breadcrumbs.map((breadcrumb, index) => (
          <li
            key={breadcrumb.path}
            className={`breadcrumbs-item ${index === breadcrumbs.length - 1 ? 'active' : ''}`}
          >
            {index === breadcrumbs.length - 1 ? (
              <span className="breadcrumbs-current">{breadcrumb.label}</span>
            ) : (
              <>
                <Link to={breadcrumb.path} className="breadcrumbs-link">
                  {breadcrumb.label}
                </Link>
                <span className="breadcrumbs-separator"> / </span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
