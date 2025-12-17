import React from 'react';
import { Breadcrumb } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  

  const breadcrumbLabels: Record<string, string> = {
    '/': 'Главная',
    '/services': 'Услуги',
    '/cart': 'Заявка'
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

  return (
    <Breadcrumb className="mb-4">
      <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>
        Главная
      </Breadcrumb.Item>
      
      {breadcrumbs.map((breadcrumb, index) => (
        <Breadcrumb.Item 
          key={breadcrumb.path} 
          linkAs={Link} 
          linkProps={{ to: breadcrumb.path }}
          active={index === breadcrumbs.length - 1}
        >
          {breadcrumb.label}
        </Breadcrumb.Item>
      ))}
    </Breadcrumb>
  );
};

export default Breadcrumbs;
