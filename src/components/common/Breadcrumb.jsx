import { Breadcrumb as BSBreadcrumb } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { MdChevronRight, MdHome } from 'react-icons/md';

const Breadcrumb = ({ items = [] }) => {
  return (
    <BSBreadcrumb className="sx-breadcrumb mb-3">
      <BSBreadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>
        <MdHome className="me-1" /> Home
      </BSBreadcrumb.Item>
      {items.map((item, index) => (
        <BSBreadcrumb.Item
          key={index}
          active={index === items.length - 1}
          linkAs={item.path ? Link : 'span'}
          linkProps={item.path ? { to: item.path } : undefined}
        >
          {index > 0 && <MdChevronRight className="mx-1 d-none" />}
          {item.label}
        </BSBreadcrumb.Item>
      ))}
    </BSBreadcrumb>
  );
};

export default Breadcrumb;
