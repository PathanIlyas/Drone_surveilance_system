import PageTitle from '../common/PageTitle';
import Breadcrumb from '../common/Breadcrumb';

const Header = ({ title, subtitle, breadcrumbs = [], actions, live = false }) => {
  return (
    <header className="page-header">
      {breadcrumbs.length > 0 && <Breadcrumb items={breadcrumbs} />}
      <PageTitle title={title} subtitle={subtitle} actions={actions} live={live} />
    </header>
  );
};

export default Header;
